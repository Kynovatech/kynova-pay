-- Kynova Pay: Campus Network Foundation & RLS
-- Migration 0003

CREATE TYPE public.campus_sub_status AS ENUM ('PENDING', 'ACTIVE', 'EXPIRED', 'REVOKED');

CREATE TABLE IF NOT EXISTS public.campus_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  duration_hours INTEGER NOT NULL CHECK (duration_hours > 0),
  price_minor BIGINT NOT NULL CHECK (price_minor > 0),
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.campus_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  package_code TEXT NOT NULL REFERENCES public.campus_packages(code) ON DELETE RESTRICT,
  institution_name TEXT NOT NULL,
  status public.campus_sub_status NOT NULL DEFAULT 'PENDING',
  access_token_hash TEXT,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.campus_access_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID NOT NULL REFERENCES public.campus_subscriptions(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  controller_session_ref TEXT,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ
);

ALTER TABLE public.campus_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campus_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campus_access_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone authenticated can read active campus packages"
  ON public.campus_packages FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Students read own campus subscriptions"
  ON public.campus_subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Students read own campus sessions"
  ON public.campus_access_sessions FOR SELECT
  USING (auth.uid() = user_id);
