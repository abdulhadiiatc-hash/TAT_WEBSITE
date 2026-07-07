import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export function useAdminSession() {
  const [state, setState] = useState<{ loading: boolean; user: User | null; isAdmin: boolean }>({
    loading: true, user: null, isAdmin: false,
  });

  useEffect(() => {
    let cancelled = false;
    async function refresh() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) { if (!cancelled) setState({ loading: false, user: null, isAdmin: false }); return; }
      const { data: adminRow } = await supabase.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
      if (!cancelled) setState({ loading: false, user, isAdmin: !!adminRow });
    }
    refresh();
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        refresh();
      }
    });
    return () => { cancelled = true; sub.subscription.unsubscribe(); };
  }, []);

  return state;
}
