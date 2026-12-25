import { supabase } from "@/lib/supabase";

/** True when the database can take a form. If not, the page shows no form instead of a form that goes nowhere. */
export async function formsReady(): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase.rpc("web_forms_ready");
  return !error && data === true;
}
