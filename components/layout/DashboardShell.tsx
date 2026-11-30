"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Lock, ShieldAlert, ArrowRight, Zap, Layers } from "lucide-react";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, login } = useGlacix();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Strict route protection: unauthenticated users are automatically redirected to /login
  useEffect(() => {
    if (hasMounted && !isAuthenticated) {
      router.replace("/login");
    }
  }, [hasMounted, isAuthenticated, router]);

  // During SSR, initial mount, or while redirecting unauthenticated users
  if (!hasMounted || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A0F1D] text-slate-100 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-2xl bg-[#FF6000]/10 border border-[#FF6000]/30 flex items-center justify-center mb-4 text-[#FF6000]">
          <Lock className="w-6 h-6 animate-pulse" />
        </div>
        <p className="text-sm font-semibold text-white">Protected Control Tower Session</p>
        <p className="text-xs text-slate-400 mt-1">Redirecting to GLACIX secure sign-in portal...</p>
        <div className="mt-4 w-6 h-6 rounded-full border-2 border-[#FF6000] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="lg:pl-64 flex flex-col flex-1 min-w-0">
        <Header onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1720px] w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
