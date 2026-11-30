"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CorporateHeader,
} from "@/components/corporate/CorporateHeader";
import {
  CorporateFooter,
} from "@/components/corporate/CorporateFooter";
import {
  QuoteModal,
} from "@/components/corporate/QuoteModal";
import {
  Thermometer,
  Truck,
  ShieldCheck,
  Cpu,
  Radio,
  ArrowRight,
  Sparkles,
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Globe2,
  Zap,
  Lock,
  ChevronRight,
  Database,
  Compass,
  FileCheck2,
  Box,
  Eye,
  Send,
  Building2,
  Mail,
  User,
  Phone,
} from "lucide-react";

export default function CorporateHomePage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>();
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(1);

  // Contact form state in homepage
  const [contactForm, setContactForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "Pharmaceutical Cold Chain",
    product: "GLACIX Go",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  const handleOpenQuote = (productName?: string) => {
    setSelectedProduct(productName);
    setIsQuoteOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);

    if (!contactForm.name.trim() || !contactForm.company.trim() || !contactForm.email.trim()) {
      setContactError("Please complete all required fields: Full Name, Company Name, and Business Email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactForm.email.trim())) {
      setContactError("Please enter a valid business email address (e.g., name@company.com).");
      return;
    }

    setIsSubmitted(true);
  };

  const industries = [
    {
      title: "Food Transportation",
      tagline: "Farm-to-fork freshness & compliance",
      tempRange: "0°C to +4°C (Chilled) / -18°C (Frozen)",
      icon: Truck,
      description:
        "Long-haul and last-mile refrigerated transport monitoring. Correlate compressor performance, door openings, and traffic congestion to prevent localized heat shocks before stock arrives at retail distribution centers.",
      benefits: [
        "Continuous GPS route tracking with geofenced temperature alerts",
        "Reefer door-open telemetry correlated with heat gain curve",
        "Automated chain-of-custody handoff logs for hauliers",
      ],
      metric: "99.8%",
      metricLabel: "Audit compliance pass rate across refrigerated fleets",
    },
    {
      title: "Dairy & Frozen Food",
      tagline: "Melt cycle & crystallization prevention",
      tempRange: "-22°C to -18°C (Deep Frozen) / +2°C to +4°C (Dairy)",
      icon: ShieldCheck,
      description:
        "Dairy proteins and ice cream emulsions require strict thermal stability. Micro-fluctuations that don't trigger typical high-temp alarms can cause crystal formation and spoilage. GLACIX AI spots progressive temperature drift early.",
      benefits: [
        "Sub-zero multi-point temperature logging across pallets",
        "Ice crystallization hazard alerts before visible thawing occurs",
        "Automated PDF excursion reports ready for food safety inspectors",
      ],
      metric: "<0.1°C",
      metricLabel: "Calibrated sensor accuracy across sub-zero storage",
    },
    {
      title: "Pharmaceutical Cold Chain",
      tagline: "GDP & FDA 21 CFR Part 11 compliant monitoring",
      tempRange: "+2°C to +8°C (Refrigerated) / -80°C (Ultra-Cold Cryo)",
      icon: Thermometer,
      description:
        "Biologics, vaccines, and cell therapies demand validated temperature compliance. GLACIX hardware delivers cryptographic audit logs, encrypted telemetry, and automated Mean Kinetic Temperature (MKT) calculations.",
      benefits: [
        "Calibrated Pt100 external probe support down to -80°C cryogenic storage",
        "Tamper-proof digital records adhering to 21 CFR Part 11 guidelines",
        "Real-time SMS, email, and webhook escalation for QA managers",
      ],
      metric: "100%",
      metricLabel: "Audit trail integrity with continuous time-stamped telemetry",
    },
    {
      title: "Cold Storage & Warehousing",
      tagline: "Macro cold-room & multi-tier pallet mesh",
      tempRange: "-25°C to +15°C across climate zones",
      icon: Layers,
      description:
        "Large distribution centers have thermal stratification, dead air pockets, and loading bay heat intrusion. GLACIX Anchor gateways mesh with up to 128 sensor nodes to create a 3D thermal map of your warehouse.",
      benefits: [
        "Long-range Sub-GHz & BLE mesh penetrating high-density racking",
        "Multi-zone climate mapping identifying refrigeration airflow dead zones",
        "Battery life up to 5 years per wireless sensor node",
      ],
      metric: "128 Nodes",
      metricLabel: "Simultaneous wireless sensors monitored per Anchor gateway",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#FF6000] selection:text-white">
      {/* 1. Header (Dark Charcoal Mindlabs Style) */}
      <CorporateHeader onOpenQuote={handleOpenQuote} />

      {/* 2. Hero Section (Mindlabs-inspired with energetic orange CTAs) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#161513] via-[#1B1A18] to-[#22201D] text-white pt-16 pb-24 sm:pt-20 sm:pb-32 border-b border-white/10">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                <span className="w-2 h-2 rounded-full bg-[#FF6000] animate-pulse" />
                <span className="text-white font-semibold">ENTERPRISE COLD CHAIN PLATFORM</span>
                <span className="text-slate-400">|</span>
                <span className="text-sky-400">HARDWARE + IOT + AI</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
                Beyond Cold. <br />
                <span className="bg-gradient-to-r from-white via-slate-100 to-[#FF6000] bg-clip-text text-transparent">
                  Beyond Limits.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Intelligent cold-chain monitoring powered by connected hardware, cloud technology and
                AI-driven insights. Protect sensitive cargo from temperature excursions anywhere on the
                globe.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  href="/solutions"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-sm font-bold tracking-wide shadow-xl shadow-orange-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Explore Solutions
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => handleOpenQuote()}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold hover:border-white/40 transition-all"
                >
                  Get a Quote
                </button>

                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-slate-300 hover:text-white text-sm font-medium hover:bg-white/5 transition-colors"
                >
                  <Eye className="w-4 h-4 text-sky-400" />
                  View Control Tower Demo
                </Link>
              </div>

              {/* Trust & Architecture Badges */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-left max-w-lg mx-auto lg:mx-0">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-white font-mono">99.98%</p>
                  <p className="text-[11px] text-slate-400 font-mono uppercase mt-0.5">Telemetry Uptime</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-[#FF6000] font-mono">&lt; 3.0s</p>
                  <p className="text-[11px] text-slate-400 font-mono uppercase mt-0.5">Alert Dispatch</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-sky-400 font-mono">-80°C</p>
                  <p className="text-[11px] text-slate-400 font-mono uppercase mt-0.5">Ultra-Cold Cryo</p>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Connected Telemetry Schematic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-[#141311] border border-white/15 p-5 shadow-2xl overflow-hidden group">
                {/* Visual Top Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-mono text-emerald-400 font-semibold text-[11px]">
                      LIVE REEFER FLEET #TRK-8842
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                    4G LTE-M • GPS LOCK
                  </span>
                </div>

                {/* Telemetry Visual Card */}
                <div className="mt-4 space-y-3.5">
                  {/* Primary Temperature Gauge */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-950/40 via-black/40 to-black/60 border border-sky-500/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Payload Chamber Temp
                      </span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-3xl font-black font-mono text-white tracking-tight">
                          -18.4°C
                        </span>
                        <span className="text-xs font-mono text-emerald-400 font-semibold">
                          [NORMAL: -20°C to -16°C]
                        </span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                      <Thermometer className="w-6 h-6 text-sky-400" />
                    </div>
                  </div>

                  {/* Secondary Sensor Strip */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Humidity</span>
                      <span className="text-sm font-bold font-mono text-white">42.8% RH</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Door State</span>
                      <span className="text-sm font-bold font-mono text-emerald-400">LOCKED</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-[10px] font-mono text-slate-400 uppercase block">Battery</span>
                      <span className="text-sm font-bold font-mono text-white">96% (32d)</span>
                    </div>
                  </div>

                  {/* Simulated AI Risk Assessment Banner */}
                  <div className="p-3 rounded-xl bg-[#FF6000]/10 border border-[#FF6000]/30 flex items-start gap-2.5 text-xs">
                    <Sparkles className="w-4 h-4 text-[#FF6000] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">GLACIX Risk Intelligence Score: 14/100</p>
                      <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                        Thermal inertia optimal. ETA 2h 14m to Chicago Cold Hub. Zero excursion probability predicted.
                      </p>
                    </div>
                  </div>

                  {/* Realtime Route Status */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Compass className="w-3.5 h-3.5 text-sky-400" />
                      <span>Route: I-80 East • 62 mph</span>
                    </div>
                    <span className="text-emerald-400 font-semibold">ON SCHEDULE</span>
                  </div>
                </div>

                {/* Subtle Concept Render Tag */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>GLACIX Go Device Telemetry Feed</span>
                  <span className="text-[#FF6000]">SIMULATED ENTERPRISE DEMO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Solutions Section (Light, Clean Corporate Surface) */}
      <section id="solutions" className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              TARGETED INDUSTRY SOLUTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              End-to-End Cold Chain Visibility for Every Operation
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether monitoring stationary ultra-low freezers, long-haul reefer containers, or dairy distribution
              centers, GLACIX delivers tailor-made sensor solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Solution Card 1 */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 group-hover:bg-[#FF6000] group-hover:text-white group-hover:border-[#FF6000] transition-colors">
                  <Thermometer className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FF6000] transition-colors">
                  Cold Chain & Warehouse Monitoring
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Fixed cold-room, walk-in freezer, and warehouse facility monitoring. Deploy wireless mesh
                  sensor networks across multi-tier racking without running cables.
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Mesh BLE
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Thermal 3D Mapping
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    5-Yr Battery
                  </span>
                </div>
              </div>
              <Link
                href="/solutions#warehouse"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6000] hover:text-[#E65500] group-hover:gap-2.5 transition-all"
              >
                Explore Solution <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Solution Card 2 */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:bg-[#FF6000] group-hover:text-white group-hover:border-[#FF6000] transition-colors">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FF6000] transition-colors">
                  Refrigerated Transport Monitoring
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Real-time cellular telematics for reefer trucks, vans, and ocean reefer boxes. Continuous GPS
                  location, compressor power status, and door-opening correlation.
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    4G LTE-M / GPS
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Door Shock Sensor
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Live Geofencing
                  </span>
                </div>
              </div>
              <Link
                href="/solutions#transport"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6000] hover:text-[#E65500] group-hover:gap-2.5 transition-all"
              >
                Explore Solution <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Solution Card 3 */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-[#FF6000] group-hover:text-white group-hover:border-[#FF6000] transition-colors">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FF6000] transition-colors">
                  Dairy & Frozen Food Monitoring
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Specialized preservation algorithms for high-value dairy, ice cream, meat, and seafood. Avoid
                  micro-thawing that causes spoilage, texture degradation, and bacterial growth.
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    -30°C Capability
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    HACCP Ready
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Texture Protection
                  </span>
                </div>
              </div>
              <Link
                href="/solutions#dairy-frozen"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6000] hover:text-[#E65500] group-hover:gap-2.5 transition-all"
              >
                Explore Solution <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Solution Card 4 */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 group-hover:bg-[#FF6000] group-hover:text-white group-hover:border-[#FF6000] transition-colors">
                  <Thermometer className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FF6000] transition-colors">
                  Pharmaceutical Cold Chain Monitoring
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Strict GDP and FDA 21 CFR Part 11 compliant tracking for vaccines, biologics, and clinical
                  trials. Continuous audit-ready thermal history with Mean Kinetic Temperature calculation.
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    GDP Compliant
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    MKT Analysis
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Calibrated Pt100
                  </span>
                </div>
              </div>
              <Link
                href="/solutions#pharmaceutical"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6000] hover:text-[#E65500] group-hover:gap-2.5 transition-all"
              >
                Explore Solution <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Solution Card 5 */}
            <div className="md:col-span-2 bg-gradient-to-br from-[#161513] to-[#22201D] text-white rounded-2xl p-7 sm:p-9 border border-slate-800 shadow-xl flex flex-col justify-between group">
              <div className="space-y-4 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6000]/10 border border-[#FF6000]/30 text-xs font-mono text-[#FF6000] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  PREDICTIVE LOGISTICS
                </div>
                <h3 className="text-2xl font-black text-white group-hover:text-[#FF6000] transition-colors">
                  Food Supply Chain Intelligence
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Combine weather forecasts, route traffic, historical insulation decay curves, and IoT telemetry
                  to forecast thermal risks hours before a critical excursion occurs. Empower dispatchers to reroute
                  shipments proactively.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200">
                    Early Anomaly Detection
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200">
                    Dynamic Excursion Risk Score
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200">
                    Automated Cargo Health Triage
                  </span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs text-slate-400 font-mono">
                  GLACIX AI Intelligence Engine v2.4
                </span>
                <Link
                  href="/solutions#food-supply"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all"
                >
                  Explore Solution <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Products Section (Smart Hardware Catalog) */}
      <section id="products" className="py-20 sm:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                CONNECTED SENSOR HARDWARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Industrial IoT Devices Engineered for Extreme Cold
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                High-precision sensors, long-lasting battery technology, and resilient cellular mesh gateways.
                All devices integrate natively with the GLACIX Control Tower platform.
              </p>
            </div>

            <button
              onClick={() => handleOpenQuote("Full Hardware Fleet")}
              className="px-6 py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold shrink-0 transition-all shadow-md shadow-orange-600/20"
            >
              Request Hardware Samples
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1: GLACIX Go */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 flex flex-col justify-between text-white relative overflow-hidden group">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono uppercase bg-sky-500/20 text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded">
                      4G LTE-M / NB-IoT
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase bg-black/40 px-1.5 py-0.5 rounded">
                      CONCEPT DESIGN
                    </span>
                  </div>
                  {/* Visual representation */}
                  <div className="flex items-center justify-center py-4">
                    <div className="w-20 h-24 rounded-lg bg-slate-950 border-2 border-sky-400/50 shadow-lg shadow-sky-500/20 flex flex-col items-center justify-center p-2 text-center group-hover:scale-105 transition-transform">
                      <Cpu className="w-6 h-6 text-sky-400 mb-1" />
                      <span className="text-[8px] font-mono font-bold tracking-widest text-white">GLACIX GO</span>
                      <span className="text-[7px] text-emerald-400 font-mono">ACTIVE</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end text-[10px] font-mono text-slate-300">
                    <span>IP67 Rugged</span>
                    <span>90-Day Battery</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">GLACIX Go</h3>
                  <p className="text-xs font-semibold text-[#FF6000] uppercase font-mono">
                    Portable & Fixed Shipment Tracker
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Designed for pallet-level and vehicle placement. Continuously monitors ambient temperature,
                    humidity, light intrusion (door openings), and 3-axis motion shock during transit.
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Accuracy: ±0.2°C (-20°C to +40°C)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Global roaming eSIM coverage across 160+ countries</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Light sensor detects unauthorized box / container opening</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/products#glacix-go"
                  className="text-xs font-bold text-slate-800 hover:text-[#FF6000] transition-colors"
                >
                  Device Specs & Datasheet →
                </Link>
                <button
                  onClick={() => handleOpenQuote("GLACIX Go")}
                  className="text-xs font-bold text-[#FF6000] hover:underline"
                >
                  Quote Device
                </button>
              </div>
            </div>

            {/* Product 2: GLACIX Anchor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl bg-gradient-to-br from-[#1C1B18] to-[#121110] p-4 flex flex-col justify-between text-white relative overflow-hidden group">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
                      Sub-GHz / BLE 5.2
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase bg-black/40 px-1.5 py-0.5 rounded">
                      CONCEPT DESIGN
                    </span>
                  </div>
                  {/* Visual representation */}
                  <div className="flex items-center justify-center py-4">
                    <div className="w-24 h-24 rounded-xl bg-slate-900 border-2 border-emerald-400/50 shadow-lg shadow-emerald-500/20 flex flex-col items-center justify-center p-2 text-center group-hover:scale-105 transition-transform">
                      <Radio className="w-7 h-7 text-emerald-400 mb-1" />
                      <span className="text-[8px] font-mono font-bold tracking-widest text-white">ANCHOR MESH</span>
                      <span className="text-[7px] text-emerald-400 font-mono">128 NODES</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end text-[10px] font-mono text-slate-300">
                    <span>Mains + Backup LiPo</span>
                    <span>Ethernet / Wi-Fi / LTE</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">GLACIX Anchor</h3>
                  <p className="text-xs font-semibold text-emerald-600 uppercase font-mono">
                    Warehouse & Cold-Room Gateway
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    A ruggedized stationary receiver that mounts on warehouse walls or ceilings. Gathers real-time
                    RF telemetry from dozens of nearby probes and relays it reliably to the GLACIX cloud.
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Connects up to 128 BLE & sub-GHz probes concurrently</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Local buffer stores 30 days of telemetry during network outage</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Dry contact relay output for local strobe / siren alarms</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/products#glacix-anchor"
                  className="text-xs font-bold text-slate-800 hover:text-[#FF6000] transition-colors"
                >
                  Gateway Specs →
                </Link>
                <button
                  onClick={() => handleOpenQuote("GLACIX Anchor")}
                  className="text-xs font-bold text-[#FF6000] hover:underline"
                >
                  Quote Gateway
                </button>
              </div>
            </div>

            {/* Product 3: GLACIX Lite */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 p-4 flex flex-col justify-between text-white relative overflow-hidden group">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono uppercase bg-slate-500/20 text-slate-300 border border-slate-500/30 px-2 py-0.5 rounded">
                      USB / Multi-Use
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase bg-black/40 px-1.5 py-0.5 rounded">
                      CONCEPT DESIGN
                    </span>
                  </div>
                  {/* Visual representation */}
                  <div className="flex items-center justify-center py-4">
                    <div className="w-16 h-24 rounded-lg bg-slate-950 border-2 border-slate-400/50 shadow-md flex flex-col items-center justify-center p-2 text-center group-hover:scale-105 transition-transform">
                      <Box className="w-6 h-6 text-slate-300 mb-1" />
                      <span className="text-[8px] font-mono font-bold tracking-widest text-white">GLACIX LITE</span>
                      <span className="text-[7px] text-sky-400 font-mono">USB LOG</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end text-[10px] font-mono text-slate-300">
                    <span>Auto PDF Export</span>
                    <span>32,000 Points</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">GLACIX Lite</h3>
                  <p className="text-xs font-semibold text-slate-600 uppercase font-mono">
                    Offline Temperature Data Logger
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Compact, economical data logger for shipments where real-time cellular connectivity is
                    unavailable or prohibited (e.g. specialized air cargo). Plug into any USB port for instant PDF.
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Instant encrypted PDF & CSV generation on plug-in</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Replaceable CR2450 coin cell battery lasts 1+ year</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>NIST-traceable calibration certificate included</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/products#glacix-lite"
                  className="text-xs font-bold text-slate-800 hover:text-[#FF6000] transition-colors"
                >
                  Logger Specs →
                </Link>
                <button
                  onClick={() => handleOpenQuote("GLACIX Lite")}
                  className="text-xs font-bold text-[#FF6000] hover:underline"
                >
                  Quote Logger
                </button>
              </div>
            </div>

            {/* Product 4: GLACIX Probe */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl bg-gradient-to-br from-indigo-950 to-slate-900 p-4 flex flex-col justify-between text-white relative overflow-hidden group">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono uppercase bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded">
                      Pt100 / Pt1000 Cryo
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase bg-black/40 px-1.5 py-0.5 rounded">
                      CONCEPT DESIGN
                    </span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <div className="w-20 h-24 rounded-lg bg-slate-900 border-2 border-purple-400/50 shadow-md flex flex-col items-center justify-center p-2 text-center group-hover:scale-105 transition-transform">
                      <Thermometer className="w-6 h-6 text-purple-400 mb-1" />
                      <span className="text-[8px] font-mono font-bold tracking-widest text-white">PROBE EXT</span>
                      <span className="text-[7px] text-purple-300 font-mono">-80°C ULTRA</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end text-[10px] font-mono text-slate-300">
                    <span>3-Meter Teflon Lead</span>
                    <span>±0.1°C High-Accuracy</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">GLACIX Probe</h3>
                  <p className="text-xs font-semibold text-purple-600 uppercase font-mono">
                    External Sensor Accessory
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    External temperature and humidity probe that connects to GLACIX Go or Anchor. Insert probe directly
                    into dry ice containers, liquid nitrogen dewars, or sealed product packaging.
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Extreme range: -80°C up to +125°C</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Food-grade 316L stainless steel insertion needle</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/products#glacix-probe"
                  className="text-xs font-bold text-slate-800 hover:text-[#FF6000] transition-colors"
                >
                  Probe Specs →
                </Link>
                <button
                  onClick={() => handleOpenQuote("GLACIX Probe")}
                  className="text-xs font-bold text-[#FF6000] hover:underline"
                >
                  Quote Probe
                </button>
              </div>
            </div>

            {/* Product 5: GLACIX Alert */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl bg-gradient-to-br from-amber-950 to-slate-900 p-4 flex flex-col justify-between text-white relative overflow-hidden group">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded">
                      Audible & Strobe Beacon
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase bg-black/40 px-1.5 py-0.5 rounded">
                      CONCEPT DESIGN
                    </span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <div className="w-20 h-24 rounded-lg bg-slate-900 border-2 border-amber-400/50 shadow-md flex flex-col items-center justify-center p-2 text-center group-hover:scale-105 transition-transform">
                      <Radio className="w-6 h-6 text-amber-400 mb-1" />
                      <span className="text-[8px] font-mono font-bold tracking-widest text-white">GLACIX ALERT</span>
                      <span className="text-[7px] text-amber-300 font-mono">95dB SIREN</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end text-[10px] font-mono text-slate-300">
                    <span>Ultra-Bright Strobe</span>
                    <span>Wireless Mesh Sync</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">GLACIX Alert</h3>
                  <p className="text-xs font-semibold text-amber-600 uppercase font-mono">
                    Local Audio & Visual Alarm Accessory
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    High-decibel audible buzzer and high-intensity LED strobe that installs directly outside
                    cold storage rooms or packing bays. Immediately alerts warehouse staff when doors stay open.
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>95dB audible alert with customizable warning tones</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>360-degree high-visibility red/amber optical strobe</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/products#glacix-alert"
                  className="text-xs font-bold text-slate-800 hover:text-[#FF6000] transition-colors"
                >
                  Alarm Station Specs →
                </Link>
                <button
                  onClick={() => handleOpenQuote("GLACIX Alert")}
                  className="text-xs font-bold text-[#FF6000] hover:underline"
                >
                  Quote Station
                </button>
              </div>
            </div>

            {/* Complete Hardware Bundle CTA Box */}
            <div className="rounded-2xl border border-dashed border-[#FF6000]/40 bg-orange-50/50 p-6 flex flex-col justify-between text-slate-900">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF6000] text-white flex items-center justify-center font-bold">
                  ★
                </div>
                <h3 className="text-xl font-black">Need a Custom Fleet Deployment?</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We configure custom pilot hardware kits tailored to your specific temperature thresholds,
                  reporting intervals, and logistics routing.
                </p>
                <div className="p-3 bg-white rounded-xl border border-orange-200 text-xs text-slate-700 space-y-1">
                  <p className="font-semibold text-slate-900">GLACIX Enterprise Hardware Pilot includes:</p>
                  <p>• 10× GLACIX Go trackers</p>
                  <p>• 2× GLACIX Anchor gateways</p>
                  <p>• Pre-configured SIM cards + Control Tower access</p>
                </div>
              </div>

              <button
                onClick={() => handleOpenQuote("Enterprise Pilot Bundle")}
                className="mt-6 w-full py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold shadow-md shadow-orange-600/30 transition-all text-center"
              >
                Inquire About Pilot Program
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Six Core Capabilities Section */}
      <section className="py-20 sm:py-28 bg-[#161513] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              PLATFORM CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Six Pillars of Continuous Cold-Chain Assurance
            </h2>
            <p className="text-base text-slate-400">
              From microscopic thermal drift to macro route optimization, GLACIX unifies physical sensor
              measurements with intelligent cloud automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#1C1B18] border border-white/10 space-y-3 hover:border-[#FF6000]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center font-bold font-mono">
                01
              </div>
              <h3 className="text-lg font-bold text-white">Real-Time Temperature Monitoring</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sub-minute telemetry logging across deep-frozen, refrigerated, and ambient cargo with ±0.1°C
                sensor resolution and automated excursion alerting.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C1B18] border border-white/10 space-y-3 hover:border-[#FF6000]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold font-mono">
                02
              </div>
              <h3 className="text-lg font-bold text-white">Precision Humidity Monitoring</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Continuous relative humidity monitoring (0–100% RH) to protect perishable fresh produce,
                prevent mold condensation, and maintain carton packaging rigidity.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C1B18] border border-white/10 space-y-3 hover:border-[#FF6000]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold font-mono">
                03
              </div>
              <h3 className="text-lg font-bold text-white">GPS Shipment Visibility</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Live location pings, dynamic geofencing, route deviations, and automated stop-detection. Know
                exactly where your temperature-critical cargo is at every second.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C1B18] border border-white/10 space-y-3 hover:border-[#FF6000]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold font-mono">
                04
              </div>
              <h3 className="text-lg font-bold text-white">Smart Alerts & Escalation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Multi-channel notifications across SMS, email, webhook, and in-app sound beacons. Tiered escalation
                ensures that unacknowledged excursions notify senior operations leaders.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C1B18] border border-white/10 space-y-3 hover:border-[#FF6000]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#FF6000] flex items-center justify-center font-bold font-mono">
                05
              </div>
              <h3 className="text-lg font-bold text-white">AI Anomaly & Risk Analysis</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Statistical risk modeling computes a 0–100 shipment health index based on progressive insulation
                decay, unexpected door activity, and compressor oscillation patterns.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C1B18] border border-white/10 space-y-3 hover:border-[#FF6000]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold font-mono">
                06
              </div>
              <h3 className="text-lg font-bold text-white">Cloud Reports & Analytics</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                One-click CSV/PDF export, automated weekly compliance reports, and carrier performance
                benchmarking to eliminate non-compliant hauliers from your supply chain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why GLACIX: End-to-End Cold Chain Intelligence */}
      <section className="py-20 sm:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                END-TO-END COLD CHAIN INTELLIGENCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Why Global Shippers Choose GLACIX Over Legacy Data Loggers
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Traditional temperature loggers are autopsy tools: you only discover a catastrophic thaw after the
                truck has already arrived at the receiving dock and the cargo is ruined.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                GLACIX transforms cold chain management into a <strong>proactive operational discipline</strong>.
                By connecting physical hardware with continuous cloud ingestion and machine learning risk models,
                dispatchers can intervene <em>before</em> spoilage occurs.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Hardware + Cloud Synergy</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Sensors, gateways, and software designed together — zero third-party device onboarding headaches.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Multi-Tenant Tenant Isolation</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Sub-organizations, regional depot permissions, and role-based access for drivers, QA, and directors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase">Simulated AI Excursion Modeling</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Identifies subtle thermal inertia drops during fuel stops and loading dock delays.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Dashboard Interactive Preview Graphic */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0A0F1D] border border-slate-800 p-6 shadow-2xl text-white space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF6000]" />
                    <span className="font-mono text-white font-bold">GLACIX CONTROL TOWER INTERFACE</span>
                  </div>
                  <Link
                    href="/login"
                    className="text-[11px] text-[#FF6000] hover:underline font-mono flex items-center gap-1"
                  >
                    Open Live Portal <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Active Reefer Fleet</span>
                    <span className="text-2xl font-bold font-mono text-white">12 Vehicles</span>
                    <span className="text-[10px] text-emerald-400 block mt-1">● 9 In Transit • 3 Loading</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Online IoT Sensors</span>
                    <span className="text-2xl font-bold font-mono text-sky-400">25 Devices</span>
                    <span className="text-[10px] text-slate-400 block mt-1">● 100% Cellular Mesh Lock</span>
                  </div>
                </div>

                {/* Simulated Chart Line Graphic */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-200">24-Hour Thermal Band Integrity</span>
                    <span className="font-mono text-emerald-400 text-[11px]">Safe Zone: -20°C to -16°C</span>
                  </div>
                  <div className="h-20 w-full flex items-end gap-1.5 pt-2">
                    {[45, 48, 52, 50, 49, 53, 51, 56, 54, 52, 51, 50, 48, 52, 50, 53, 51, 52, 50, 49, 51, 52].map(
                      (val, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${val}%` }}
                          className={`flex-1 rounded-t transition-all ${
                            idx === 15 ? "bg-[#FF6000]" : "bg-sky-500/80 hover:bg-sky-400"
                          }`}
                          title={`Hour ${idx}: Optimal temp`}
                        />
                      )
                    )}
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>00:00 UTC</span>
                    <span className="text-[#FF6000] font-semibold">15:00 Door Event Checked</span>
                    <span>23:59 UTC</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 flex items-center justify-between">
                  <span>99.4% Compliance Score across 48 Active Shipments</span>
                  <Link href="/login" className="font-semibold underline">
                    Enter Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How GLACIX Works (4-Step Process) */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              OPERATIONAL WORKFLOW
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How GLACIX Delivers End-to-End Cold Chain Assurance
            </h2>
            <p className="text-base text-slate-600">
              A streamlined, robust architecture bridging edge sensors, global cellular data transmission, and
              instant management oversight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div
              onClick={() => setActiveStep(1)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                activeStep === 1
                  ? "bg-white border-[#FF6000] shadow-xl ring-2 ring-[#FF6000]/20"
                  : "bg-white/80 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#FF6000] text-white flex items-center justify-center font-bold font-mono text-sm mb-4">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Edge Collection</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Smart GLACIX devices collect temperature, humidity, GPS location, and door activity directly
                inside reefers or cold-storage rooms.
              </p>
            </div>

            {/* Step 2 */}
            <div
              onClick={() => setActiveStep(2)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                activeStep === 2
                  ? "bg-white border-[#FF6000] shadow-xl ring-2 ring-[#FF6000]/20"
                  : "bg-white/80 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold font-mono text-sm mb-4">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Cloud Transmission</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Data securely reaches the GLACIX Cloud via cellular LTE-M, NB-IoT, or warehouse Wi-Fi with
                end-to-end TLS 1.3 encryption.
              </p>
            </div>

            {/* Step 3 */}
            <div
              onClick={() => setActiveStep(3)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                activeStep === 3
                  ? "bg-white border-[#FF6000] shadow-xl ring-2 ring-[#FF6000]/20"
                  : "bg-white/80 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold font-mono text-sm mb-4">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">AI Anomaly Analysis</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                GLACIX Intelligence analyzes sensor streams, flags progressive thermal drift, and detects door
                openings correlating with ambient heat gain.
              </p>
            </div>

            {/* Step 4 */}
            <div
              onClick={() => setActiveStep(4)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                activeStep === 4
                  ? "bg-white border-[#FF6000] shadow-xl ring-2 ring-[#FF6000]/20"
                  : "bg-white/80 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold font-mono text-sm mb-4">
                4
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Control Tower Action</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Operations teams monitor live fleet telemetry, acknowledge alerts, download compliance PDFs, and
                contact drivers to take immediate corrective actions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Industries We Serve (Interactive Tabs) */}
      <section className="py-20 sm:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              INDUSTRY VERTICALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Engineered for the Strictest Quality Standards
            </h2>
          </div>

          {/* Industry Tab Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {industries.map((ind, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndustryTab(idx)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeIndustryTab === idx
                    ? "bg-[#161513] text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {ind.title}
              </button>
            ))}
          </div>

          {/* Selected Industry Card */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6000] text-white flex items-center justify-center">
                    {React.createElement(industries[activeIndustryTab].icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">
                      {industries[activeIndustryTab].title}
                    </h3>
                    <p className="text-xs text-[#FF6000] font-mono font-semibold">
                      {industries[activeIndustryTab].tagline}
                    </p>
                  </div>
                </div>

                <div className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-800">
                  Target Band: {industries[activeIndustryTab].tempRange}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {industries[activeIndustryTab].description}
                </p>

                <div className="space-y-2 pt-2">
                  {industries[activeIndustryTab].benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
                <span className="text-[10px] font-mono uppercase text-slate-400">Key Compliance Benchmark</span>
                <p className="text-4xl font-black font-mono text-slate-900">
                  {industries[activeIndustryTab].metric}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {industries[activeIndustryTab].metricLabel}
                </p>
                <button
                  onClick={() => handleOpenQuote(industries[activeIndustryTab].title)}
                  className="mt-2 w-full py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-sm"
                >
                  Request Solution Proposal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Resources & Knowledge Center Preview */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                KNOWLEDGE CENTER & GUIDES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                Cold Chain Industry Guides & Documentation
              </h2>
            </div>
            <Link
              href="/about#resources"
              className="text-xs font-bold text-[#FF6000] hover:underline flex items-center gap-1 shrink-0"
            >
              Browse All Resources <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-[#FF6000] bg-orange-50 px-2 py-0.5 rounded font-bold">
                  REGULATORY COMPLIANCE
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  FDA 21 CFR Part 11 & EU GDP Handbook
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A comprehensive operational guide on digital audit trails, electronic signatures, and temperature
                  mapping validation protocols.
                </p>
              </div>
              <Link
                href="/about#compliance"
                className="text-xs font-bold text-slate-800 hover:text-[#FF6000] pt-4 border-t border-slate-100 flex items-center gap-1"
              >
                Read Guide <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-sky-600 bg-sky-50 px-2 py-0.5 rounded font-bold">
                  HARDWARE ENGINEERING
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  Sub-Zero Battery Chemistry Optimization
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  How specialized Li-SOCl2 cell chemistry enables GLACIX sensors to maintain multi-year battery life
                  inside -30°C commercial freezers.
                </p>
              </div>
              <Link
                href="/products#glacix-go"
                className="text-xs font-bold text-slate-800 hover:text-[#FF6000] pt-4 border-t border-slate-100 flex items-center gap-1"
              >
                View Whitepaper <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-bold">
                  AI INTELLIGENCE
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  Mean Kinetic Temperature (MKT) Methodology
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Understanding why simple arithmetic averages fail in pharmaceutical logistics, and how MKT provides
                  a realistic view of drug degradation.
                </p>
              </div>
              <Link
                href="/about#technology"
                className="text-xs font-bold text-slate-800 hover:text-[#FF6000] pt-4 border-t border-slate-100 flex items-center gap-1"
              >
                Explore Methodology <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Contact and Get a Quote Section */}
      <section id="contact" className="py-20 sm:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                CONNECT WITH OUR ENGINEERS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Request a Quote or Schedule an IoT Hardware Pilot
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Connect with our cold-chain hardware specialists. We help you choose the right sensor form factors,
                connectivity options, and telemetry reporting frequencies for your fleet.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-100 text-xs text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Direct Enterprise Inquiry</p>
                    <p className="text-slate-500 font-mono">solutions@glacix.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Commercial Sales</p>
                    <p className="text-slate-500 font-mono">+1 (800) 555-GLACIX</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Rapid Enterprise Pilot</p>
                    <p className="text-slate-500">Hardware shipped in 48 hours for qualified logistics operators</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Quote / Contact Form */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Thank You, {contactForm.name}!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Your request for <strong className="text-slate-900">{contactForm.company}</strong> has been
                    registered. A GLACIX cold chain hardware engineer will reach out to{" "}
                    <strong className="text-slate-900">{contactForm.email}</strong> within 1 business day.
                  </p>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-500 max-w-md mx-auto text-left space-y-1">
                    <p className="font-semibold text-slate-700">✓ Form Validation Passed</p>
                    <p className="text-[11px] text-slate-500">
                      Simulation Notice: This commercial enquiry is validated in frontend demo mode and does not send external emails until backend email services are wired in Stage 3.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] text-white text-xs font-bold"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Request Hardware & Software Quotation</h3>

                  {contactError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
                      {contactError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Rivera"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Arctic Logistics Ltd"
                        value={contactForm.company}
                        onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Business Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@arcticlogistics.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Industry Vertical</label>
                      <select
                        value={contactForm.industry}
                        onChange={(e) => setContactForm({ ...contactForm, industry: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      >
                        <option value="Pharmaceutical Cold Chain">Pharmaceutical Cold Chain</option>
                        <option value="Food Transportation">Food Transportation</option>
                        <option value="Dairy & Frozen Food">Dairy & Frozen Food</option>
                        <option value="Cold Storage & Warehousing">Cold Storage & Warehousing</option>
                        <option value="Other Industry">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Hardware Interest</label>
                      <select
                        value={contactForm.product}
                        onChange={(e) => setContactForm({ ...contactForm, product: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      >
                        <option value="GLACIX Go (Cellular Tracker)">GLACIX Go (Cellular Tracker)</option>
                        <option value="GLACIX Anchor (Warehouse Gateway)">GLACIX Anchor (Warehouse Gateway)</option>
                        <option value="GLACIX Lite (USB Data Logger)">GLACIX Lite (USB Data Logger)</option>
                        <option value="GLACIX Probe (Cryo Pt100)">GLACIX Probe (Cryo Pt100)</option>
                        <option value="Complete Enterprise Package">Complete Enterprise Package</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Deployment Details</label>
                    <textarea
                      rows={3}
                      placeholder="Number of monitored trucks, temperature ranges, or specific warehouse square footage..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      🔒 Your commercial data is strictly confidential.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/30 active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submit Quote Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Footer (Dark Charcoal Mindlabs Style) */}
      <CorporateFooter />

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialProduct={selectedProduct}
      />
    </div>
  );
}
