export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          display_name: string | null;
          phone_number: string | null;
          avatar_url: string | null;
          kyc_tier: "TIER_1" | "TIER_2" | "TIER_3";
          role: "CUSTOMER" | "MERCHANT" | "ADMIN";
          onboarding_completed: boolean;
          preferred_theme: "light" | "dark" | "system";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          first_name: string;
          last_name: string;
          display_name?: string | null;
          phone_number?: string | null;
          avatar_url?: string | null;
          onboarding_completed?: boolean;
          preferred_theme?: "light" | "dark" | "system";
        };
        Update: {
          first_name?: string;
          last_name?: string;
          display_name?: string | null;
          phone_number?: string | null;
          avatar_url?: string | null;
          onboarding_completed?: boolean;
          preferred_theme?: "light" | "dark" | "system";
          updated_at?: string;
        };
        Relationships: [];
      };
      wallets: {
        Row: {
          id: string;
          user_id: string;
          currency: string;
          account_reference: string;
          status: "ACTIVE" | "FROZEN" | "SUSPENDED" | "RESTRICTED" | "CLOSED";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          currency?: string;
          account_reference: string;
          status?: "ACTIVE" | "FROZEN" | "SUSPENDED" | "RESTRICTED" | "CLOSED";
        };
        Update: {
          status?: "ACTIVE" | "FROZEN" | "SUSPENDED" | "RESTRICTED" | "CLOSED";
        };
        Relationships: [];
      };
      wallet_balance_snapshots: {
        Row: {
          wallet_id: string;
          currency: string;
          available_minor: number;
          pending_minor: number;
          last_ledger_tx_id: string | null;
          updated_at: string;
        };
        Insert: {
          wallet_id: string;
          currency?: string;
          available_minor?: number;
          pending_minor?: number;
        };
        Update: {
          available_minor?: number;
          pending_minor?: number;
        };
        Relationships: [];
      };
      ledger_accounts: {
        Row: {
          id: string;
          wallet_id: string | null;
          account_code: string;
          account_type: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
          currency: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          wallet_id?: string | null;
          account_code: string;
          account_type: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
          currency?: string;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          wallet_id: string;
          reference: string;
          idempotency_key: string;
          type:
            | "WALLET_FUNDING"
            | "PEER_TRANSFER"
            | "MERCHANT_PAYMENT"
            | "SERVICE_PURCHASE"
            | "CAMPUS_SUBSCRIPTION"
            | "REVERSAL";
          direction: "CREDIT" | "DEBIT";
          amount_minor: number;
          fee_minor: number;
          currency: string;
          status: "PENDING" | "SETTLED" | "FAILED" | "REVERSED";
          counterparty: string;
          description: string;
          metadata: Json;
          created_at: string;
          settled_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          wallet_id: string;
          reference: string;
          idempotency_key: string;
          type:
            | "WALLET_FUNDING"
            | "PEER_TRANSFER"
            | "MERCHANT_PAYMENT"
            | "SERVICE_PURCHASE"
            | "CAMPUS_SUBSCRIPTION"
            | "REVERSAL";
          direction: "CREDIT" | "DEBIT";
          amount_minor: number;
          fee_minor?: number;
          currency?: string;
          status?: "PENDING" | "SETTLED" | "FAILED" | "REVERSED";
          counterparty: string;
          description: string;
          metadata?: Json;
        };
        Update: {
          status?: "PENDING" | "SETTLED" | "FAILED" | "REVERSED";
          settled_at?: string | null;
        };
        Relationships: [];
      };
      ledger_entries: {
        Row: {
          id: string;
          transaction_id: string;
          ledger_account_id: string;
          entry_type: "DEBIT" | "CREDIT";
          amount_minor: number;
          currency: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          transaction_id: string;
          ledger_account_id: string;
          entry_type: "DEBIT" | "CREDIT";
          amount_minor: number;
          currency?: string;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      payment_intents: {
        Row: {
          id: string;
          user_id: string;
          wallet_id: string;
          reference: string;
          idempotency_key: string;
          amount_minor: number;
          currency: string;
          status: "CREATED" | "AUTHORIZED" | "CAPTURED" | "FAILED" | "CANCELLED";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          wallet_id: string;
          reference: string;
          idempotency_key: string;
          amount_minor: number;
          currency?: string;
        };
        Update: {
          status?: "CREATED" | "AUTHORIZED" | "CAPTURED" | "FAILED" | "CANCELLED";
        };
        Relationships: [];
      };
      funding_requests: {
        Row: {
          id: string;
          user_id: string;
          wallet_id: string;
          reference: string;
          idempotency_key: string;
          channel: "BANK_TRANSFER" | "CARD" | "USSD";
          amount_minor: number;
          currency: string;
          status: "PENDING" | "CONFIRMED" | "FAILED" | "EXPIRED";
          provider_reference: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          wallet_id: string;
          reference: string;
          idempotency_key: string;
          channel: "BANK_TRANSFER" | "CARD" | "USSD";
          amount_minor: number;
          currency?: string;
        };
        Update: {
          status?: "PENDING" | "CONFIRMED" | "FAILED" | "EXPIRED";
          provider_reference?: string | null;
        };
        Relationships: [];
      };
      campus_subscriptions: {
        Row: {
          id: string;
          user_id: string;
          package_code: string;
          institution_name: string;
          status: "PENDING" | "ACTIVE" | "EXPIRED" | "REVOKED";
          expires_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          package_code: string;
          institution_name: string;
        };
        Update: {
          status?: "PENDING" | "ACTIVE" | "EXPIRED" | "REVOKED";
          expires_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}
