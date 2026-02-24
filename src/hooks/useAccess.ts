"use client";

import { useEffect, useState } from "react";

const ACCESS_KEY = "toyshop_access_granted";
const ADMIN_KEY = "toyshop_admin_access";

export function useAccess() {
  const [hasAccess, setHasAccess] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(ACCESS_KEY);
    setHasAccess(stored === "true");
    setHydrated(true);
  }, []);

  const grantAccess = () => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(ACCESS_KEY, "true");
    setHasAccess(true);
  };

  const revokeAccess = () => {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(ACCESS_KEY);
    setHasAccess(false);
  };

  return { hasAccess, hydrated, grantAccess, revokeAccess };
}

export function useAdminAccess() {
  const [hasAdminAccess, setHasAdminAccess] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(ADMIN_KEY);
    setHasAdminAccess(stored === "true");
    setHydrated(true);
  }, []);

  const grantAdminAccess = () => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(ADMIN_KEY, "true");
    setHasAdminAccess(true);
  };

  const revokeAdminAccess = () => {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(ADMIN_KEY);
    setHasAdminAccess(false);
  };

  return { hasAdminAccess, hydrated, grantAdminAccess, revokeAdminAccess };
}

