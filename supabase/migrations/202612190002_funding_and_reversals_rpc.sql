-- Kynova Pay: Stage 05 Funding Initiation, Verified Settlement & Compensating Reversals
-- Migration 0005 (202612190002)

-- 1. Initiate Wallet Funding (Pending only; NEVER credits available balance)
CREATE OR REPLACE FUNCTION public.initiate_wallet_funding(
  p_user_id UUID,
  p_amount_minor BIGINT,
  p_channel public.funding_channel,
  p_idempotency_key TEXT
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_existing_ref TEXT;
  v_wallet public.wallets%ROWTYPE;
  v_ref TEXT;
  v_tx_id UUID;
BEGIN
  IF p_amount_minor < 10000 THEN
    RAISE EXCEPTION 'Minimum funding amount is 10,000 kobo (NGN 100).';
  END IF;

  IF p_idempotency_key IS NULL OR LENGTH(TRIM(p_idempotency_key)) < 8 THEN
    RAISE EXCEPTION 'Valid idempotency key is required.';
  END IF;

  SELECT reference INTO v_existing_ref
  FROM public.funding_requests
  WHERE idempotency_key = p_idempotency_key;

  IF v_existing_ref IS NOT NULL THEN
    RETURN v_existing_ref;
  END IF;

  SELECT * INTO v_wallet FROM public.wallets
  WHERE user_id = p_user_id AND currency = 'NGN';

  IF v_wallet.id IS NULL THEN
    RAISE EXCEPTION 'Customer wallet not found.';
  END IF;
  IF v_wallet.status <> 'ACTIVE' THEN
    RAISE EXCEPTION 'Wallet is % and cannot initiate funding.', v_wallet.status;
  END IF;

  v_ref := 'KYN-FND-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', '') FROM 1 FOR 10));

  INSERT INTO public.funding_requests (
    user_id, wallet_id, reference, idempotency_key, channel, amount_minor, currency, status
  )
  VALUES (
    p_user_id, v_wallet.id, v_ref, p_idempotency_key, p_channel, p_amount_minor, 'NGN', 'PENDING'
  );

  INSERT INTO public.ledger_transactions (
    reference, idempotency_key, transaction_type, lifecycle_status,
    currency, amount_minor, fee_minor, initiator_user_id, description
  )
  VALUES (
    v_ref, p_idempotency_key, 'WALLET_FUNDING', 'PENDING',
    'NGN', p_amount_minor, 0, p_user_id, 'Wallet funding initiated via ' || p_channel::TEXT
  )
  RETURNING id INTO v_tx_id;

  UPDATE public.wallet_balance_snapshots
  SET pending_minor = pending_minor + p_amount_minor,
      updated_at = NOW()
  WHERE wallet_id = v_wallet.id;

  INSERT INTO public.financial_events (
    ledger_transaction_id, wallet_id, actor_user_id, event_type,
    previous_status, new_status, reason
  )
  VALUES (
    v_tx_id, v_wallet.id, p_user_id, 'FUNDING_INITIATED',
    'INITIATED', 'PENDING', 'Awaiting verified payment provider settlement'
  );

  RETURN v_ref;
END;
$$;

-- 2. Confirm Wallet Funding (Server-verified webhook / settlement ONLY)
CREATE OR REPLACE FUNCTION public.confirm_wallet_funding(
  p_reference TEXT,
  p_provider_reference TEXT,
  p_amount_minor BIGINT
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_req public.funding_requests%ROWTYPE;
  v_tx public.ledger_transactions%ROWTYPE;
  v_clearing_acct_id UUID;
  v_wallet_acct_id UUID;
BEGIN
  SELECT * INTO v_req FROM public.funding_requests
  WHERE reference = p_reference FOR UPDATE;

  IF v_req.id IS NULL THEN
    RAISE EXCEPTION 'Funding request % not found.', p_reference;
  END IF;

  SELECT * INTO v_tx FROM public.ledger_transactions WHERE reference = p_reference FOR UPDATE;

  -- Idempotent return if already confirmed
  IF v_req.status = 'CONFIRMED' THEN
    RETURN v_tx.id;
  END IF;

  IF v_req.status <> 'PENDING' THEN
    RAISE EXCEPTION 'Funding request % is % and cannot be confirmed.', p_reference, v_req.status;
  END IF;

  IF v_req.amount_minor <> p_amount_minor THEN
    RAISE EXCEPTION 'Settlement amount mismatch for %.', p_reference;
  END IF;

  SELECT id INTO v_clearing_acct_id FROM public.ledger_accounts WHERE account_code = 'SYS-FUNDING-CLEARING-NGN';
  SELECT id INTO v_wallet_acct_id FROM public.ledger_accounts WHERE wallet_id = v_req.wallet_id;

  UPDATE public.funding_requests
  SET status = 'CONFIRMED', provider_reference = p_provider_reference
  WHERE id = v_req.id;

  UPDATE public.ledger_transactions
  SET lifecycle_status = 'SUCCESSFUL', updated_at = NOW()
  WHERE id = v_tx.id;

  -- Balanced double-entry: DR Funding Clearing Asset, CR Customer Wallet Liability
  INSERT INTO public.ledger_entries (transaction_id, ledger_account_id, entry_type, amount_minor, currency)
  VALUES
    (v_tx.id, v_clearing_acct_id, 'DEBIT', p_amount_minor, 'NGN'),
    (v_tx.id, v_wallet_acct_id, 'CREDIT', p_amount_minor, 'NGN');

  INSERT INTO public.transactions (
    user_id, wallet_id, reference, idempotency_key, type, direction,
    amount_minor, fee_minor, currency, status, counterparty, description, settled_at
  )
  VALUES (
    v_req.user_id, v_req.wallet_id, p_reference, v_req.idempotency_key || ':settled',
    'WALLET_FUNDING', 'CREDIT', p_amount_minor, 0, 'NGN', 'SETTLED',
    COALESCE(p_provider_reference, v_req.channel::TEXT), 'Wallet Funding Confirmed', NOW()
  );

  UPDATE public.wallet_balance_snapshots
  SET pending_minor = GREATEST(0, pending_minor - p_amount_minor),
      available_minor = available_minor + p_amount_minor,
      last_ledger_tx_id = v_tx.id,
      updated_at = NOW()
  WHERE wallet_id = v_req.wallet_id;

  INSERT INTO public.financial_events (
    ledger_transaction_id, wallet_id, actor_user_id, event_type,
    previous_status, new_status, reason
  )
  VALUES (
    v_tx.id, v_req.wallet_id, v_req.user_id, 'FUNDING_CONFIRMED',
    'PENDING', 'SUCCESSFUL', 'Verified provider reference: ' || COALESCE(p_provider_reference, 'N/A')
  );

  RETURN v_tx.id;
END;
$$;

-- 3. Controlled Compensating Reversal / Refund (Never mutates historical ledger_entries)
CREATE OR REPLACE FUNCTION public.reverse_or_refund_transaction(
  p_original_reference TEXT,
  p_reason TEXT,
  p_actor_user_id UUID,
  p_is_refund BOOLEAN DEFAULT FALSE,
  p_idempotency_key TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_existing_rev_id UUID;
  v_orig public.ledger_transactions%ROWTYPE;
  v_rev_id UUID;
  v_rev_ref TEXT;
  v_target_status public.financial_lifecycle_status;
  v_entry RECORD;
BEGIN
  IF p_idempotency_key IS NOT NULL THEN
    SELECT id INTO v_existing_rev_id FROM public.ledger_transactions WHERE idempotency_key = p_idempotency_key;
    IF v_existing_rev_id IS NOT NULL THEN
      RETURN v_existing_rev_id;
    END IF;
  END IF;

  SELECT * INTO v_orig FROM public.ledger_transactions
  WHERE reference = p_original_reference FOR UPDATE;

  IF v_orig.id IS NULL THEN
    RAISE EXCEPTION 'Original transaction % not found.', p_original_reference;
  END IF;

  IF v_orig.lifecycle_status IN ('REVERSED', 'REFUNDED') THEN
    RAISE EXCEPTION 'Transaction % is already %.', p_original_reference, v_orig.lifecycle_status;
  END IF;

  IF v_orig.lifecycle_status <> 'SUCCESSFUL' THEN
    RAISE EXCEPTION 'Only SUCCESSFUL transactions can be reversed or refunded.';
  END IF;

  v_target_status := CASE WHEN p_is_refund THEN 'REFUNDED' ELSE 'REVERSED' END;
  v_rev_ref := 'KYN-REV-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', '') FROM 1 FOR 10));

  INSERT INTO public.ledger_transactions (
    reference, idempotency_key, transaction_type, lifecycle_status,
    currency, amount_minor, fee_minor, initiator_user_id, parent_transaction_id, description
  )
  VALUES (
    v_rev_ref, COALESCE(p_idempotency_key, 'rev:' || p_original_reference),
    'REVERSAL', 'SUCCESSFUL',
    v_orig.currency, v_orig.amount_minor, 0, p_actor_user_id, v_orig.id,
    COALESCE(p_reason, 'Compensating reversal')
  )
  RETURNING id INTO v_rev_id;

  -- Post exact opposite entries for every historical ledger_entry
  FOR v_entry IN
    SELECT ledger_account_id, entry_type, amount_minor, currency
    FROM public.ledger_entries
    WHERE transaction_id = v_orig.id
  LOOP
    INSERT INTO public.ledger_entries (transaction_id, ledger_account_id, entry_type, amount_minor, currency)
    VALUES (
      v_rev_id,
      v_entry.ledger_account_id,
      CASE WHEN v_entry.entry_type = 'DEBIT' THEN 'CREDIT'::public.ledger_entry_type ELSE 'DEBIT'::public.ledger_entry_type END,
      v_entry.amount_minor,
      v_entry.currency
    );

    -- Update wallet snapshots for any customer wallet account affected
    UPDATE public.wallet_balance_snapshots wbs
    SET available_minor = available_minor + CASE
          WHEN v_entry.entry_type = 'DEBIT' THEN v_entry.amount_minor
          ELSE -v_entry.amount_minor
        END,
        last_ledger_tx_id = v_rev_id,
        updated_at = NOW()
    FROM public.ledger_accounts la
    WHERE la.id = v_entry.ledger_account_id
      AND la.wallet_id = wbs.wallet_id;
  END LOOP;

  UPDATE public.ledger_transactions
  SET lifecycle_status = v_target_status, updated_at = NOW()
  WHERE id = v_orig.id;

  INSERT INTO public.financial_events (
    ledger_transaction_id, actor_user_id, event_type,
    previous_status, new_status, reason
  )
  VALUES (
    v_orig.id, p_actor_user_id,
    CASE WHEN p_is_refund THEN 'TRANSACTION_REFUNDED' ELSE 'TRANSACTION_REVERSED' END,
    'SUCCESSFUL', v_target_status, p_reason
  );

  RETURN v_rev_id;
END;
$$;

-- Restrict execution permissions strictly to service_role
REVOKE ALL ON FUNCTION public.initiate_wallet_funding(UUID, BIGINT, public.funding_channel, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.initiate_wallet_funding(UUID, BIGINT, public.funding_channel, TEXT) TO service_role;

REVOKE ALL ON FUNCTION public.confirm_wallet_funding(TEXT, TEXT, BIGINT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.confirm_wallet_funding(TEXT, TEXT, BIGINT) TO service_role;

REVOKE ALL ON FUNCTION public.reverse_or_refund_transaction(TEXT, TEXT, UUID, BOOLEAN, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.reverse_or_refund_transaction(TEXT, TEXT, UUID, BOOLEAN, TEXT) TO service_role;
