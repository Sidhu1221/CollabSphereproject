"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function DashboardRouterPage() {
  const router = useRouter();
  const { user, session } = useAuth();

  useEffect(() => {
    const role = user?.user_metadata?.role as "volunteer" | "organization" | undefined;
    if (role === "organization") {
      console.log("[ROUTER TELEMETRY] Directing Organization user to /dashboard/organization");
      router.replace("/dashboard/organization");
    } else {
      console.log("[ROUTER TELEMETRY] Directing Volunteer user to /dashboard/volunteer");
      router.replace("/dashboard/volunteer");
    }
  }, [user, router]);

  return (
    <main className="w-full bg-white flex-1 py-16 px-4 text-center font-mono">
      <div className="inline-block w-6 h-6 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mb-3"></div>
      <div className="text-xs font-bold tracking-widest text-slate-700 uppercase">
        REDIRECTING TO YOUR DESIGNATED ROLE WORKSPACE...
      </div>
    </main>
  );
}
