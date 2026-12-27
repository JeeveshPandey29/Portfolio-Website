/**
 * Supabase Public Configuration
 * ------------------------------------------------------------------
 * Safe to include in frontend code ONLY when RLS is enabled on all
 * tables and storage buckets (see supabase/schema.sql).
 *
 * SECURITY RULE: NEVER paste your `sb_secret_...` (or legacy
 * `service_role`) key here! Only use the Project URL and the public
 * `sb_publishable_...` key.
 */
window.PORTFOLIO_SUPABASE_CONFIG = {
  SUPABASE_URL: "https://sofniioqhxvpwivcirfi.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Nx6f_dUc38ptPmJrzNEoTw_WuN4cTUC",
  STORAGE_BUCKET: "portfolio-media"
};
