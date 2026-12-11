BEGIN;

DROP TABLE IF EXISTS public.password_reset_tokens;
DROP TABLE IF EXISTS public.email_verification_tokens;
DROP TABLE IF EXISTS public.auth_sessions;
DROP TABLE IF EXISTS public.auth_users;

ALTER TABLE IF EXISTS public.containers DROP COLUMN IF EXISTS alert_sent;

COMMIT;
