"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * Whether a session exists. Uses `getSession()` (local cookie read) rather than
 * `getUser()` (network round trip): the landing only adapts its CTAs, the real
 * authorization happens on the target pages.
 */
export function useAuthed(): boolean {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    createClient()
      .auth.getSession()
      .then(({ data }) => setAuthed(!!data.session));
  }, []);
  return authed;
}
