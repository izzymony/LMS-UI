"use client";

import { useEffect, useState } from "react";

export default function HydrationGuard({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Ensures hydration only happens on client AFTER DOM is stable
    setTimeout(() => setReady(true), 0);
  }, []);

  if (!ready) return null; // Prevent hydration mismatch

  return <>{children}</>;
}
