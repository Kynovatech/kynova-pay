-- Kynova Pay: Stage 05 Financial Engine, Double-Entry Ledger & Atomic RPCs
-- Migration 0004 (202612190001)

-- 1. Extend wallet_status to support SUSPENDED and RESTRICTED
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum e
    JOIN pg_type t ON e.enumtypid = t.oid
    WHERE t.typname = 'wallet_status' AND e.enumlabel = 'SUSPENDED'
  ) THEN
    ALTER TYPE public.wallet_status ADD VALUE 'SUSPENDED';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum e
    JOIN pg_type t ON e.enumtypid = t.oid
    WHERE t.typname = 'wallet_status' AND e.enumlabel = 'RESTRICTED'
  ) THEN
    ALTER TYPE public.wallet_status ADD VALUE 'RESTRICTED';
  END IF;
END $$;

-- 2. Lifecycle status enum for ledger_transactions
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'financial_lifecycle_status') THEN
    CREATE TYPE public.financial_lifecycle_status AS ENUM (
      'INITIATED',
      'PENDING',
      'PROCESSING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
      'REVERSED',
      'REFUNDED'
    );
  END IF;
END $$;

-- 3. Authoritative double-entry journal header (ledger_transactions)
CREATE TABLE IF NOT EXISTS public.ledger_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  idempotency_key TEXT NOT NULL UNIQUE,
  transaction_type public.transaction_type NOT NULL,
  lifecycle_status public.financial_lifecycle_status NOT NULL DEFAULT 'INITIATED',
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),
  fee_minor BIGINT NOT NULL DEFAULT 0 CHECK (fee_minor >= 0),
  initiator_user_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  parent_transaction_id UUID REFERENCES public.ledger_transactions(id) ON DELETE RESTRICT,
  description TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ledger_tx_initiator ON public.ledger_transactions(initiator_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ledger_tx_status ON public.ledger_transactions(lifecycle_status);

-- 4. Atomic cached balance snapshots (always updated inside ledger posting transactions)
CREATE TABLE IF NOT EXISTS public.wallet_balance_snapshots (
  wallet_id UUID PRIMARY KEY REFERENCES public.wallets(id) ON DELETE RESTRICT,
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
  available_minor BIGINT NOT NULL DEFAULT 0 CHECK (available_minor >= 0),
  pending_minor BIGINT NOT NULL DEFAULT 0 CHECK (pending_minor >= 0),
  last_ledger_tx_id UUID REFERENCES public.ledger_transactions(id) ON DELETE RESTRICT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Immutable financial audit & state-transition events
CREATE TABLE IF NOT EXISTS public.financial_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ledger_transaction_id UUID REFERENCES public.ledger_transactions(id) ON DELETE RESTRICT,
  wallet_id UUID REFERENCES public.wallets(id) ON DELETE RESTRICT,
  actor_user_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  event_type TEXT NOT NULL,
  previous_status public.financial_lifecycle_status,
  new_status public.financial_lifecycle_status,
  reason TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_financial_events_tx ON public.financial_events(ledger_transaction_id, created_at DESC);

-- Prevent mutation of financial_events
CREATE OR REPLACE FUNCTION public.prevent_financial_event_mutation()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'Financial events are append-only and immutable.';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_financial_events_immutable ON public.financial_events;
CREATE TRIGGER trg_financial_events_immutable
  BEFORE UPDATE OR DELETE ON public.financial_events
  FOR EACH ROW EXECUTE FUNCTION public.prevent_financial_event_mutation();

-- 6. Seed System Chart of Accounts (NGN)
INSERT INTO public.ledger_accounts (account_code, account_type, currency)
VALUES
  ('SYS-SETTLEMENT-NGN', 'ASSET', 'NGN'),
  ('SYS-FUNDING-CLEARING-NGN', 'ASSET', 'NGN'),
  ('SYS-PAYMENT-CLEARING-NGN', 'LIABILITY', 'NGN'),
  ('SYS-FEE-REVENUE-NGN', 'REVENUE', 'NGN'),
  ('SYS-REFUND-REVERSAL-NGN', 'EXPENSE', 'NGN')
ON CONFLICT (account_code) DO NOTHING;

-- 7. RLS on new tables (strict read-only for owner; zero browser write access)
ALTER TABLE public.ledger_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_balance_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Customers read own ledger transactions" ON public.ledger_transactions;
CREATE POLICY "Customers read own ledger transactions"
  ON public.ledger_transactions FOR SELECT
  USING (auth.uid() = initiator_user_id);

DROP POLICY IF EXISTS "Customers read own wallet balance snapshots" ON public.wallet_balance_snapshots;
CREATE POLICY "Customers read own wallet balance snapshots"
  ON public.wallet_balance_snapshots FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wallets w
      WHERE w.id = wallet_balance_snapshots.wallet_id
        AND w.user_id = auth.uid()
    )
  );

-- financial_events has zero browser policies (service_role / trusted server only).

-- 8. Atomic Wallet Provisioning Function
CREATE OR REPLACE FUNCTION public.provision_customer_wallet(
  p_user_id UUID,
  p_currency CHAR(3) DEFAULT 'NGN'
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_wallet_id UUID;
  v_ref TEXT;
BEGIN
  SELECT id INTO v_wallet_id
  FROM public.wallets
  WHERE user_id = p_user_id AND currency = p_currency;

  IF v_wallet_id IS NOT NULL THEN
    RETURN v_wallet_id;
  END IF;

  v_ref := 'KP-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', '') FROM 1 FOR 8));

  INSERT INTO public.wallets (user_id, currency, account_reference, status)
  VALUES (p_user_id, p_currency, v_ref, 'ACTIVE')
  RETURNING id INTO v_wallet_id;

  INSERT INTO public.ledger_accounts (wallet_id, account_code, account_type, currency)
  VALUES (v_wallet_id, 'CUST-WALLET-' || v_ref, 'LIABILITY', p_currency);

  INSERT INTO public.wallet_balance_snapshots (wallet_id, currency, available_minor, pending_minor)
  VALUES (v_wallet_id, p_currency, 0, 0);

  INSERT INTO public.financial_events (wallet_id, actor_user_id, event_type, reason)
  VALUES (v_wallet_id, p_user_id, 'WALLET_PROVISIONED', 'Customer wallet provisioned');

  RETURN v_wallet_id;
END;
$$;

-- 9. Atomic Internal Transfer Function (Deadlock-safe FOR UPDATE locking + double-entry)
CREATE OR REPLACE FUNCTION public.execute_internal_transfer(
  p_sender_user_id UUID,
  p_recipient_account_ref TEXT,
  p_amount_minor BIGINT,
  p_fee_minor BIGINT DEFAULT 0,
  p_narration TEXT DEFAULT 'Kynova internal transfer',
  p_idempotency_key TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_existing_tx_id UUID;
  v_sender_wallet public.wallets%ROWTYPE;
  v_recipient_wallet public.wallets%ROWTYPE;
  v_sender_snap public.wallet_balance_snapshots%ROWTYPE;
  v_sender_acct_id UUID;
  v_recipient_acct_id UUID;
  v_fee_acct_id UUID;
  v_tx_id UUID;
  v_ref TEXT;
BEGIN
  IF p_amount_minor <= 0 OR p_fee_minor < 0 THEN
    RAISE EXCEPTION 'Invalid transfer or fee amount.';
  END IF;

  IF p_idempotency_key IS NULL OR LENGTH(TRIM(p_idempotency_key)) < 8 THEN
    RAISE EXCEPTION 'Valid idempotency key is required.';
  END IF;

  -- Idempotency check
  SELECT id INTO v_existing_tx_id
  FROM public.ledger_transactions
  WHERE idempotency_key = p_idempotency_key;

  IF v_existing_tx_id IS NOT NULL THEN
    RETURN v_existing_tx_id;
  END IF;

  -- Resolve wallets
  SELECT * INTO v_sender_wallet FROM public.wallets
  WHERE user_id = p_sender_user_id AND currency = 'NGN';

  SELECT * INTO v_recipient_wallet FROM public.wallets
  WHERE account_reference = UPPER(TRIM(p_recipient_account_ref)) AND currency = 'NGN';

  IF v_sender_wallet.id IS NULL THEN
    RAISE EXCEPTION 'Sender wallet not found.';
  END IF;
  IF v_recipient_wallet.id IS NULL THEN
    RAISE EXCEPTION 'Recipient wallet not found.';
  END IF;
  IF v_sender_wallet.id = v_recipient_wallet.id THEN
    RAISE EXCEPTION 'Cannot transfer to the same wallet.';
  END IF;
  IF v_sender_wallet.status <> 'ACTIVE' THEN
    RAISE EXCEPTION 'Sender wallet is % and cannot send funds.', v_sender_wallet.status;
  END IF;
  IF v_recipient_wallet.status <> 'ACTIVE' THEN
    RAISE EXCEPTION 'Recipient wallet is % and cannot receive funds.', v_recipient_wallet.status;
  END IF;

  -- Deterministic lock ordering to prevent deadlocks
  IF v_sender_wallet.id < v_recipient_wallet.id THEN
    PERFORM 1 FROM public.wallet_balance_snapshots WHERE wallet_id = v_sender_wallet.id FOR UPDATE;
    PERFORM 1 FROM public.wallet_balance_snapshots WHERE wallet_id = v_recipient_wallet.id FOR UPDATE;
  ELSE
    PERFORM 1 FROM public.wallet_balance_snapshots WHERE wallet_id = v_recipient_wallet.id FOR UPDATE;
    PERFORM 1 FROM public.wallet_balance_snapshots WHERE wallet_id = v_sender_wallet.id FOR UPDATE;
  END IF;

  SELECT * INTO v_sender_snap FROM public.wallet_balance_snapshots WHERE wallet_id = v_sender_wallet.id;
  IF v_sender_snap.available_minor < (p_amount_minor + p_fee_minor) THEN
    RAISE EXCEPTION 'Insufficient available wallet balance.';
  END IF;

  SELECT id INTO v_sender_acct_id FROM public.ledger_accounts WHERE wallet_id = v_sender_wallet.id;
  SELECT id INTO v_recipient_acct_id FROM public.ledger_accounts WHERE wallet_id = v_recipient_wallet.id;
  SELECT id INTO v_fee_acct_id FROM public.ledger_accounts WHERE account_code = 'SYS-FEE-REVENUE-NGN';

  v_ref := 'KYN-TRF-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', '') FROM 1 FOR 10));

  INSERT INTO public.ledger_transactions (
    reference, idempotency_key, transaction_type, lifecycle_status,
    currency, amount_minor, fee_minor, initiator_user_id, description
  )
  VALUES (
    v_ref, p_idempotency_key, 'PEER_TRANSFER', 'SUCCESSFUL',
    'NGN', p_amount_minor, p_fee_minor, p_sender_user_id, p_narration
  )
  RETURNING id INTO v_tx_id;

  -- Mirror into customer-facing transactions table for sender and recipient
  INSERT INTO public.transactions (
    user_id, wallet_id, reference, idempotency_key, type, direction,
    amount_minor, fee_minor, currency, status, counterparty, description, settled_at
  )
  VALUES
    (
      v_sender_wallet.user_id, v_sender_wallet.id, v_ref || '-DR', p_idempotency_key || ':dr',
      'PEER_TRANSFER', 'DEBIT', p_amount_minor, p_fee_minor, 'NGN', 'SETTLED',
      v_recipient_wallet.account_reference, p_narration, NOW()
    ),
    (
      v_recipient_wallet.user_id, v_recipient_wallet.id, v_ref || '-CR', p_idempotency_key || ':cr',
      'PEER_TRANSFER', 'CREDIT', p_amount_minor, 0, 'NGN', 'SETTLED',
      v_sender_wallet.account_reference, p_narration, NOW()
    );

  -- Balanced double-entry postings: DR Sender Liability, CR Recipient Liability (+ CR Fee Revenue)
  INSERT INTO public.ledger_entries (transaction_id, ledger_account_id, entry_type, amount_minor, currency)
  VALUES
    (v_tx_id, v_sender_acct_id, 'DEBIT', p_amount_minor + p_fee_minor, 'NGN'),
    (v_tx_id, v_recipient_acct_id, 'CREDIT', p_amount_minor, 'NGN');

  IF p_fee_minor > 0 THEN
    INSERT INTO public.ledger_entries (transaction_id, ledger_account_id, entry_type, amount_minor, currency)
    VALUES (v_tx_id, v_fee_acct_id, 'CREDIT', p_fee_minor, 'NGN');
  END IF;

  -- Atomic snapshot updates
  UPDATE public.wallet_balance_snapshots
  SET available_minor = available_minor - (p_amount_minor + p_fee_minor),
      last_ledger_tx_id = v_tx_id,
      updated_at = NOW()
  WHERE wallet_id = v_sender_wallet.id;

  UPDATE public.wallet_balance_snapshots
  SET available_minor = available_minor + p_amount_minor,
      last_ledger_tx_id = v_tx_id,
      updated_at = NOW()
  WHERE wallet_id = v_recipient_wallet.id;

  INSERT INTO public.financial_events (
    ledger_transaction_id, wallet_id, actor_user_id, event_type,
    previous_status, new_status, reason
  )
  VALUES (
    v_tx_id, v_sender_wallet.id, p_sender_user_id, 'TRANSFER_SETTLED',
    'INITIATED', 'SUCCESSFUL', p_narration
  );

  RETURN v_tx_id;
END;
$$;

-- 10. Restrict SECURITY DEFINER function execution permissions
REVOKE ALL ON FUNCTION public.provision_customer_wallet(UUID, CHAR) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.provision_customer_wallet(UUID, CHAR) TO service_role;

REVOKE ALL ON FUNCTION public.execute_internal_transfer(UUID, TEXT, BIGINT, BIGINT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.execute_internal_transfer(UUID, TEXT, BIGINT, BIGINT, TEXT, TEXT) TO service_role;
