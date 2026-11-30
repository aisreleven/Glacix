"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Search,
  Menu,
  X,
  Layers,
  Thermometer,
  Truck,
  ShieldCheck,
  Cpu,
  Radio,
  FileText,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { QuoteModal } from "./QuoteModal";
import { SearchModal } from "./SearchModal";

interface CorporateHeaderProps {
  onOpenQuote?: (productName?: string) => void;
}

export function CorporateHeader({ onOpenQuote }: CorporateHeaderProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<string | undefined>();

  const handleOpenQuote = (productName?: string) => {
    setSelectedProductForQuote(productName);
    if (onOpenQuote) {
      onOpenQuote(productName);
    } else {
      setIsQuoteOpen(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#161513]/95 backdrop-blur-md border-b border-white/10 text-slate-100 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-cyan-400 to-[#FF6000] p-0.5 shadow-lg shadow-sky-500/10 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#161513] rounded-[10px] flex items-center justify-center">
                <Layers className="w-5 h-5 text-sky-400 group-hover:text-[#FF6000] transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-wider text-white font-mono">
                  GLACIX
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#FF6000] bg-[#FF6000]/10 border border-[#FF6000]/30 px-1.5 py-0.5 rounded-full font-bold">
                  IOT
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider font-mono uppercase">
                Beyond Cold. Beyond Limits.
              </p>
            </div>
          </Link>

          {/* Center: Desktop Navigation Bar with Mindlabs-inspired Dropdowns */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("solutions")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  activeDropdown === "solutions"
                    ? "text-[#FF6000] bg-white/5"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === "solutions" ? "rotate-180 text-[#FF6000]" : "text-slate-400"
                  }`}
                />
              </button>

              {activeDropdown === "solutions" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[580px] p-4 bg-[#1A1917] border border-white/10 rounded-2xl shadow-2xl animate-fade-in grid grid-cols-2 gap-2 mt-1">
                  <div className="col-span-2 pb-2 mb-2 border-b border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
                      Targeted Cold Chain Solutions
                    </span>
                    <Link
                      href="/solutions"
                      className="text-xs text-[#FF6000] hover:underline flex items-center gap-1"
                    >
                      View All Solutions <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <Link
                    href="/solutions#warehouse"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <Thermometer className="w-4 h-4 text-sky-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Cold Chain & Warehouse
                      </p>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        Fixed cold-room & pallet mesh monitoring.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/solutions#transport"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <Truck className="w-4 h-4 text-emerald-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Refrigerated Transport
                      </p>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        In-transit GPS + door telemetry for reefers.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/solutions#dairy-frozen"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <ShieldCheck className="w-4 h-4 text-indigo-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Dairy & Frozen Food
                      </p>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        Prevent texture loss and melt deviations.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/solutions#pharmaceutical"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <Thermometer className="w-4 h-4 text-cyan-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Pharmaceutical Biologics
                      </p>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        GDP & FDA 21 CFR Part 11 compliant.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/solutions#food-supply"
                    className="col-span-2 flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/5 transition-colors group border border-white/5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <Sparkles className="w-4 h-4 text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Food Supply Chain Intelligence
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Predictive excursion intelligence across farm, packing, distribution and retail.
                      </p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("products")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  activeDropdown === "products"
                    ? "text-[#FF6000] bg-white/5"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === "products" ? "rotate-180 text-[#FF6000]" : "text-slate-400"
                  }`}
                />
              </button>

              {activeDropdown === "products" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] p-4 bg-[#1A1917] border border-white/10 rounded-2xl shadow-2xl animate-fade-in grid grid-cols-2 gap-2 mt-1">
                  <div className="col-span-2 pb-2 mb-2 border-b border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
                      Connected IoT Sensor Hardware
                    </span>
                    <Link
                      href="/products"
                      className="text-xs text-[#FF6000] hover:underline flex items-center gap-1"
                    >
                      Browse Full Catalog <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <Link
                    href="/products#glacix-go"
                    className="p-3 rounded-xl hover:bg-white/5 transition-colors group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-[#FF6000]">
                        GLACIX Go
                      </span>
                      <span className="text-[10px] font-mono bg-sky-500/10 text-sky-400 px-1.5 py-0.5 rounded">
                        4G LTE-M / GPS
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Portable real-time cellular shipment tracker with door shock and temperature logging.
                    </p>
                  </Link>

                  <Link
                    href="/products#glacix-anchor"
                    className="p-3 rounded-xl hover:bg-white/5 transition-colors group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-[#FF6000]">
                        GLACIX Anchor
                      </span>
                      <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">
                        Warehouse Gateway
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Fixed cold-room receiver aggregating telemetry from up to 128 multi-point probe nodes.
                    </p>
                  </Link>

                  <Link
                    href="/products#glacix-lite"
                    className="p-3 rounded-xl hover:bg-white/5 transition-colors group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-[#FF6000]">
                        GLACIX Lite
                      </span>
                      <span className="text-[10px] font-mono bg-slate-500/20 text-slate-300 px-1.5 py-0.5 rounded">
                        Offline Logger
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Ultra-low-power USB multi-use cold chain temperature data logger for point-to-point transit.
                    </p>
                  </Link>

                  <Link
                    href="/products#glacix-probe"
                    className="p-3 rounded-xl hover:bg-white/5 transition-colors group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-[#FF6000]">
                        GLACIX Probe
                      </span>
                      <span className="text-[10px] font-mono bg-purple-500/10 text-purple-400 px-1.5 py-0.5 rounded">
                        External Sensor
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Precision Pt100/Pt1000 accessory probe calibrated for ultra-low temperature cryogenic tanks.
                    </p>
                  </Link>

                  <Link
                    href="/products#glacix-alert"
                    className="col-span-2 p-2.5 rounded-xl bg-[#FF6000]/5 border border-[#FF6000]/20 hover:bg-[#FF6000]/10 transition-colors group flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <Radio className="w-4 h-4 text-[#FF6000]" />
                      <span className="text-xs font-semibold text-white">GLACIX Alert Station</span>
                      <span className="text-[10px] text-slate-400">— Local audible and strobe warning beacon</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF6000]" />
                  </Link>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("resources")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  activeDropdown === "resources"
                    ? "text-[#FF6000] bg-white/5"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === "resources" ? "rotate-180 text-[#FF6000]" : "text-slate-400"
                  }`}
                />
              </button>

              {activeDropdown === "resources" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 p-3 bg-[#1A1917] border border-white/10 rounded-2xl shadow-2xl animate-fade-in space-y-1 mt-1">
                  <Link
                    href="/about#resources"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <BookOpen className="w-4 h-4 text-[#FF6000]" />
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Knowledge Center & Blog
                      </p>
                      <p className="text-[11px] text-slate-400">Cold chain guides and excursion mitigation.</p>
                    </div>
                  </Link>

                  <Link
                    href="/about#documentation"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <FileText className="w-4 h-4 text-sky-400 group-hover:text-[#FF6000]" />
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Hardware Documentation
                      </p>
                      <p className="text-[11px] text-slate-400">Datasheets, pinouts, and quickstart manuals.</p>
                    </div>
                  </Link>

                  <Link
                    href="/about#faq"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <HelpCircle className="w-4 h-4 text-emerald-400 group-hover:text-[#FF6000]" />
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Frequently Asked Questions
                      </p>
                      <p className="text-[11px] text-slate-400">Device battery life, cellular roaming & setup.</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("company")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  activeDropdown === "company"
                    ? "text-[#FF6000] bg-white/5"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === "company" ? "rotate-180 text-[#FF6000]" : "text-slate-400"
                  }`}
                />
              </button>

              {activeDropdown === "company" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 p-3 bg-[#1A1917] border border-white/10 rounded-2xl shadow-2xl animate-fade-in space-y-1 mt-1">
                  <div className="pb-2 mb-1 border-b border-white/10 flex items-center justify-between px-1">
                    <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
                      About GLACIX
                    </span>
                    <Link
                      href="/about"
                      className="text-xs text-[#FF6000] hover:underline flex items-center gap-1"
                    >
                      Overview <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <Link
                    href="/about#mission"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <Sparkles className="w-4 h-4 text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Mission & Vision
                      </p>
                      <p className="text-[11px] text-slate-400">Zero excursions across global freight.</p>
                    </div>
                  </Link>

                  <Link
                    href="/about#technology"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <Layers className="w-4 h-4 text-sky-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Hardware + AI Philosophy
                      </p>
                      <p className="text-[11px] text-slate-400">Integrated silicon to neural prediction.</p>
                    </div>
                  </Link>

                  <Link
                    href="/about#compliance"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Regulatory & Standards
                      </p>
                      <p className="text-[11px] text-slate-400">FDA 21 CFR Part 11, GDP, ISO 9001.</p>
                    </div>
                  </Link>

                  <Link
                    href="/contact"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]">
                      <FileText className="w-4 h-4 text-purple-400 group-hover:text-[#FF6000]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-[#FF6000]">
                        Contact Enterprise Team
                      </p>
                      <p className="text-[11px] text-slate-400">Offices, support & quotation requests.</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Contact Link */}
            <Link
              href="/contact"
              className="px-3.5 py-2 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-full transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2.5">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search GLACIX"
              className="p-2.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Search (Cmd+K)"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Get a Quote Button (Bright Orange Mindlabs Style) */}
            <button
              onClick={() => handleOpenQuote()}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md shadow-orange-600/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              Get a Quote
            </button>

            {/* Sign In Button */}
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all hover:border-white/30"
            >
              Sign In
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl lg:hidden text-slate-300 hover:text-white hover:bg-white/10 transition-colors ml-1"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#161513] px-5 py-6 space-y-4 max-h-[85vh] overflow-y-auto animate-fade-in">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Solutions
              </span>
              <div className="grid grid-cols-1 gap-1.5 pt-1">
                <Link
                  href="/solutions#warehouse"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5"
                >
                  Cold Chain & Warehouse Monitoring
                </Link>
                <Link
                  href="/solutions#transport"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5"
                >
                  Refrigerated Transport Monitoring
                </Link>
                <Link
                  href="/solutions#dairy-frozen"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5"
                >
                  Dairy & Frozen Food Monitoring
                </Link>
                <Link
                  href="/solutions#pharmaceutical"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5"
                >
                  Pharmaceutical Biologics (GDP)
                </Link>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Hardware Products
              </span>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/products#glacix-go"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-lg bg-white/5 text-xs text-white"
                >
                  <p className="font-semibold text-[#FF6000]">GLACIX Go</p>
                  <p className="text-[10px] text-slate-400">Cellular Tracker</p>
                </Link>
                <Link
                  href="/products#glacix-anchor"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-lg bg-white/5 text-xs text-white"
                >
                  <p className="font-semibold text-sky-400">GLACIX Anchor</p>
                  <p className="text-[10px] text-slate-400">Warehouse Mesh</p>
                </Link>
                <Link
                  href="/products#glacix-lite"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-lg bg-white/5 text-xs text-white"
                >
                  <p className="font-semibold text-slate-200">GLACIX Lite</p>
                  <p className="text-[10px] text-slate-400">USB Data Logger</p>
                </Link>
                <Link
                  href="/products#glacix-probe"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-lg bg-white/5 text-xs text-white"
                >
                  <p className="font-semibold text-purple-400">GLACIX Probe</p>
                  <p className="text-[10px] text-slate-400">Pt100 Cryo Sensor</p>
                </Link>
              </div>
            </div>

            {/* Resources (Mobile) */}
            <div className="space-y-1 pt-2 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Resources
              </span>
              <div className="grid grid-cols-1 gap-1 pt-1">
                <Link
                  href="/about#resources"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Knowledge Center & Blog
                </Link>
                <Link
                  href="/about#documentation"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Hardware Documentation & Datasheets
                </Link>
                <Link
                  href="/about#faq"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Frequently Asked Questions (FAQ)
                </Link>
              </div>
            </div>

            {/* Company & Support (Mobile) */}
            <div className="space-y-1 pt-2 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Company & Contact
              </span>
              <div className="grid grid-cols-1 gap-1 pt-1">
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  About GLACIX Overview
                </Link>
                <Link
                  href="/about#mission"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Mission & Vision
                </Link>
                <Link
                  href="/about#compliance"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Compliance & Standards (FDA 21 CFR Part 11)
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Contact & Enterprise Sales
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleOpenQuote();
                }}
                className="w-full py-3 rounded-full bg-[#FF6000] text-white font-bold text-sm text-center shadow-md shadow-orange-600/30"
              >
                Get a Quote
              </button>
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 rounded-full bg-white/10 border border-white/15 text-white font-semibold text-sm text-center"
              >
                Sign In to Control Tower
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Quote Request Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialProduct={selectedProductForQuote}
      />

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
