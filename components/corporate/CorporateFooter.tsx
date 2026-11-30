"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Layers, ArrowRight, ShieldCheck, Mail, Phone, MapPin, Globe, CheckCircle } from "lucide-react";
import { QuoteModal } from "./QuoteModal";

export function CorporateFooter() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [emailSub, setEmailSub] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub.includes("@")) {
      setIsSubscribed(true);
      setEmailSub("");
    }
  };

  return (
    <>
      <footer className="w-full bg-[#121110] text-slate-300 border-t border-white/10 select-none">
        {/* Top Pre-Footer Call to Action Banner */}
        <div className="border-b border-white/10 bg-gradient-to-r from-[#171614] via-[#1C1B18] to-[#171614]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <span className="text-[11px] font-mono tracking-widest text-[#FF6000] uppercase font-bold">
                ENTERPRISE COLD CHAIN INFRASTRUCTURE
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1 tracking-tight">
                Eliminate Temperature Excursions Across Your Supply Chain.
              </h2>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Deploy smart GLACIX IoT hardware and AI predictive monitoring in days. Talk to our cold chain
                hardware engineers about pilot deployments.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => setIsQuoteOpen(true)}
                className="px-7 py-3.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white font-bold text-sm shadow-xl shadow-orange-600/30 hover:scale-105 active:scale-95 transition-all"
              >
                Request Hardware Quote
              </button>
              <Link
                href="/login"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all"
              >
                Access Control Tower
              </Link>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
            {/* Col 1 & 2: Brand & Mission */}
            <div className="lg:col-span-2 space-y-4">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-cyan-400 to-[#FF6000] p-0.5">
                  <div className="w-full h-full bg-[#121110] rounded-[10px] flex items-center justify-center">
                    <Layers className="w-4 h-4 text-sky-400" />
                  </div>
                </div>
                <span className="text-xl font-black tracking-wider text-white font-mono">
                  GLACIX
                </span>
              </Link>

              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                GLACIX Technologies combines connected cold-chain hardware, resilient cloud architecture,
                and specialized predictive AI to ensure zero excursions across global temperature-sensitive
                freight.
              </p>

              {/* Status Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>GLACIX Cloud & IoT Mesh: Operational</span>
              </div>

              {/* Newsletter subscription */}
              <div className="pt-2">
                <p className="text-xs font-medium text-slate-300 mb-2">
                  Subscribe to Cold Chain Briefings
                </p>
                {isSubscribed ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <CheckCircle className="w-4 h-4" /> Thank you for subscribing.
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                    <input
                      type="email"
                      required
                      placeholder="Enter business email"
                      value={emailSub}
                      onChange={(e) => setEmailSub(e.target.value)}
                      className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-full text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#FF6000]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="px-4 py-2 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold shrink-0 transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Col 3: Solutions */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-wider uppercase text-white font-bold">
                Solutions
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link href="/solutions#warehouse" className="hover:text-white transition-colors">
                    Cold Chain & Warehouse
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#transport" className="hover:text-white transition-colors">
                    Refrigerated Transport
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#dairy-frozen" className="hover:text-white transition-colors">
                    Dairy & Frozen Food
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#pharmaceutical" className="hover:text-white transition-colors">
                    Pharmaceutical Biologics
                  </Link>
                </li>
                <li>
                  <Link href="/solutions#food-supply" className="hover:text-white transition-colors">
                    Food Supply Chain AI
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Products */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-wider uppercase text-white font-bold">
                Hardware
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link href="/products#glacix-go" className="hover:text-white transition-colors">
                    GLACIX Go Cellular Tracker
                  </Link>
                </li>
                <li>
                  <Link href="/products#glacix-anchor" className="hover:text-white transition-colors">
                    GLACIX Anchor Mesh Gateway
                  </Link>
                </li>
                <li>
                  <Link href="/products#glacix-lite" className="hover:text-white transition-colors">
                    GLACIX Lite USB Logger
                  </Link>
                </li>
                <li>
                  <Link href="/products#glacix-probe" className="hover:text-white transition-colors">
                    GLACIX Probe Precision Pt100
                  </Link>
                </li>
                <li>
                  <Link href="/products#glacix-alert" className="hover:text-white transition-colors">
                    GLACIX Alert Station
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 5: Resources */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-wider uppercase text-white font-bold">
                Resources
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link href="/about#resources" className="hover:text-white transition-colors">
                    Cold Chain Blog & Insights
                  </Link>
                </li>
                <li>
                  <Link href="/about#documentation" className="hover:text-white transition-colors">
                    Hardware Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/about#compliance" className="hover:text-white transition-colors">
                    FDA 21 CFR Part 11 & GDP
                  </Link>
                </li>
                <li>
                  <Link href="/about#faq" className="hover:text-white transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-white transition-colors">
                    Customer Portal Login
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 6: Company & Contact */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-wider uppercase text-white font-bold">
                Company
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About GLACIX
                  </Link>
                </li>
                <li>
                  <Link href="/about#mission" className="hover:text-white transition-colors">
                    Mission & Vision
                  </Link>
                </li>
                <li>
                  <Link href="/about#technology" className="hover:text-white transition-colors">
                    Hardware + Software Philosophy
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Enterprise Sales
                  </Link>
                </li>
                <li>
                  <Link href="/contact#support" className="hover:text-white transition-colors">
                    Technical Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright Bar */}
        <div className="border-t border-white/10 bg-black/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-mono">
            <div>
              &copy; {new Date().getFullYear()} GLACIX Technologies, Inc. All rights reserved. Beyond Cold. Beyond Limits.
            </div>

            <div className="flex items-center gap-4">
              <Link href="/about" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/about" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <span>•</span>
              <Link href="/about" className="hover:text-white transition-colors">
                Security Architecture
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Quote Request Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  );
}
