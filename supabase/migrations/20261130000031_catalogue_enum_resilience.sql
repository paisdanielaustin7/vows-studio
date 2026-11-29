-- Migration 031: Catalogue Enum Expansion & Resilience
-- Purpose: Authorize common unit and category aliases directly in Postgres service_unit and service_category enums

ALTER TYPE service_unit ADD VALUE IF NOT EXISTS 'item';
ALTER TYPE service_unit ADD VALUE IF NOT EXISTS 'day';
ALTER TYPE service_unit ADD VALUE IF NOT EXISTS 'hour';
ALTER TYPE service_unit ADD VALUE IF NOT EXISTS 'session';
ALTER TYPE service_unit ADD VALUE IF NOT EXISTS 'fixed';

ALTER TYPE service_category ADD VALUE IF NOT EXISTS 'cinematography';
ALTER TYPE service_category ADD VALUE IF NOT EXISTS 'other';

NOTIFY pgrst, 'reload schema';
