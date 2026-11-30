"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGlacix } from "@/lib/context/GlacixContext";
import {
  Layers,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Zap,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useGlacix();

  const [email, setEmail] = useState("alex@acmecoldchain.com");
  const [password, setPassword] = useState("SecureP@ssw0rd2026");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    try {
      await login(email, password);
      // Short delay for realistic feel
      setTimeout(() => {
        router.push("/dashboard");
      }, 400);
    } catch {
      setErrorMessage("Authentication failed. Please verify credentials.");
      setIsLoading(false);
    }
  };

  const handleInstantDemo = async () => {
    setIsLoading(true);
    await login("alex@acmecoldchain.com", "SecureP@ssw0rd2026");
    setTimeout(() => {
      router.push("/dashboard");
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#141311] text-slate-100 flex flex-col justify-between selection:bg-[#FF6000] selection:text-white">
      {/* Top Navbar */}
      <header className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 via-cyan-400 to-[#FF6000] p-0.5">
            <div className="w-full h-full bg-[#141311] rounded-[6px] flex items-center justify-center">
              <Layers className="w-4 h-4 text-sky-400" />
            </div>
          </div>
          <span className="text-lg font-black tracking-wider text-white font-mono">
            GLACIX
          </span>
          <span className="text-[9px] font-mono tracking-widest text-[#FF6000] bg-[#FF6000]/10 border border-[#FF6000]/30 px-1.5 py-0.5 rounded-full font-bold ml-1">
            CONTROL TOWER
          </span>
        </Link>

        <Link
          href="/"
          className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1"
        >
          ← Return to Corporate Website
        </Link>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#1B1A17] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6000] to-orange-400 p-0.5 mx-auto mb-3 shadow-lg shadow-orange-500/20">
              <div className="w-full h-full bg-[#1B1A17] rounded-[14px] flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#FF6000]" />
              </div>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">Sign In to Control Tower</h1>
            <p className="text-xs text-slate-400">
              Enter authorized credentials to monitor refrigerated fleets, shipments and IoT sensors.
            </p>
          </div>

          {/* Demo Banner Notice */}
          <div className="p-3 rounded-2xl bg-[#FF6000]/10 border border-[#FF6000]/30 text-xs text-slate-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#FF6000]">
              <ShieldCheck className="w-4 h-4" />
              <span>SIMULATED DEMO ENVIRONMENT</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Pre-filled with authorized demo profile: <strong>Alex Rivera (Fleet Admin)</strong>. Click below to sign in or explore with one click.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Business Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#FF6000] transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-300">Password</label>
                <span className="text-[10px] text-slate-400">Default: SecureP@ssw0rd2026</span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#FF6000] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
            >
              {isLoading ? (
                "Authenticating..."
              ) : (
                <>
                  <span>Sign In to Control Tower</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick 1-Click Demo Access */}
          <div className="pt-2 border-t border-white/10 text-center">
            <button
              onClick={handleInstantDemo}
              disabled={isLoading}
              className="w-full py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>One-Click Instant Demo Access</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer info */}
      <footer className="px-6 py-4 border-t border-white/10 text-center text-[11px] text-slate-400 font-mono">
        GLACIX Technologies &copy; {new Date().getFullYear()} • Enterprise Cold Chain IoT Platform • Beyond Cold. Beyond Limits.
      </footer>
    </div>
  );
}
