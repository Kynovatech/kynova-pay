-- Kynova Pay: Stage 06B Multi-Gateway Payment Infrastructure (PaymentPoint First)
-- Migration 0006 (202612190003)

CREATE TABLE IF NOT EXISTS public.payment_providers (
  code TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  is_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  priority INTEGER NOT NULL DEFAULT 10,
  environment TEXT NOT NULL DEFAULT 'sandbox' CHECK (environment IN ('sandbox', 'production')),
  supported_methods TEXT[] NOT NULL DEFAULT ARRAY['BANK_TRANSFER'],
  supported_currencies CHAR(3)[] NOT NULL DEFAULT ARRAY['NGN'],
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.payment_providers (
  code, display_name, is_enabled, is_default, priority, environment, supported_methods, supported_currencies
)
VALUES
  ('PAYMENTPOINT', 'PaymentPoint', TRUE, TRUE, 1, 'sandbox', ARRAY['VIRTUAL_ACCOUNT', 'BANK_TRANSFER'], ARRAY['NGN']),
  ('FUTURE_GATEWAY_02', 'Reserved Gateway 02', FALSE, FALSE, 2, 'sandbox', ARRAY['CARD', 'BANK_TRANSFER', 'USSD'], ARRAY['NGN']),
  ('FUTURE_GATEWAY_03', 'Reserved Gateway 03', FALSE, FALSE, 3, 'sandbox', ARRAY['CARD', 'BANK_TRANSFER'], ARRAY['NGN']),
  ('FUTURE_GATEWAY_04', 'Reserved Gateway 04', FALSE, FALSE, 4, 'sandbox', ARRAY['BANK_TRANSFER'], ARRAY['NGN'])
ON CONFLICT (code) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.provider_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  wallet_id UUID NOT NULL REFERENCES public.wallets(id) ON DELETE RESTRICT,
  provider_code TEXT NOT NULL REFERENCES public.payment_providers(code) ON DELETE RESTRICT,
  account_number TEXT NOT NULL,
  account_name TEXT NOT NULL,
  bank_name TEXT NOT NULL,
  bank_code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (provider_code, account_number)
);

CREATE INDEX IF NOT EXISTS idx_provider_accounts_user ON public.provider_accounts(user_id);

CREATE TABLE IF NOT EXISTS public.payment_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  wallet_id UUID NOT NULL REFERENCES public.wallets(id) ON DELETE RESTRICT,
  provider_code TEXT NOT NULL REFERENCES public.payment_providers(code) ON DELETE RESTRICT,
  internal_reference TEXT NOT NULL UNIQUE,
  idempotency_key TEXT NOT NULL UNIQUE,
  payment_method TEXT NOT NULL,
  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
  status public.financial_lifecycle_status NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.provider_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_code TEXT NOT NULL REFERENCES public.payment_providers(code) ON DELETE RESTRICT,
  provider_reference TEXT NOT NULL,
  internal_reference TEXT NOT NULL,
  ledger_transaction_id UUID REFERENCES public.ledger_transactions(id) ON DELETE RESTRICT,
  gross_amount_minor BIGINT NOT NULL CHECK (gross_amount_minor > 0),
  provider_fee_minor BIGINT NOT NULL DEFAULT 0 CHECK (provider_fee_minor >= 0),
  settlement_amount_minor BIGINT NOT NULL CHECK (settlement_amount_minor >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
  status TEXT NOT NULL,
  raw_payload JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (provider_code, provider_reference)
);

CREATE INDEX IF NOT EXISTS idx_provider_tx_internal_ref ON public.provider_transactions(internal_reference);

CREATE TABLE IF NOT EXISTS public.provider_webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_code TEXT NOT NULL REFERENCES public.payment_providers(code) ON DELETE RESTRICT,
  provider_event_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  signature_valid BOOLEAN NOT NULL,
  processing_status TEXT NOT NULL DEFAULT 'RECEIVED' CHECK (processing_status IN ('RECEIVED', 'PROCESSED', 'DUPLICATE', 'REJECTED')),
  payload JSONB NOT NULL DEFAULT '{}'::JSONB,
  error_message TEXT,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  processed_at TIMESTAMPTZ,
  UNIQUE (provider_code, provider_event_id)
);

CREATE TABLE IF NOT EXISTS public.settlement_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_code TEXT NOT NULL REFERENCES public.payment_providers(code) ON DELETE RESTRICT,
  settlement_batch_ref TEXT NOT NULL UNIQUE,
  gross_minor BIGINT NOT NULL CHECK (gross_minor >= 0),
  fee_minor BIGINT NOT NULL DEFAULT 0 CHECK (fee_minor >= 0),
  net_minor BIGINT NOT NULL CHECK (net_minor >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
  settled_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.payment_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settlement_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users read enabled payment providers"
  ON public.payment_providers FOR SELECT
  USING (is_enabled = TRUE);

CREATE POLICY "Customers read own provider virtual accounts"
  ON public.provider_accounts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Customers read own payment attempts"
  ON public.payment_attempts FOR SELECT
  USING (auth.uid() = user_id);

-- provider_transactions, provider_webhook_events, settlement_records are strictly server-only (service_role).
