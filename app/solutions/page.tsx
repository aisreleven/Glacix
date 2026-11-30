"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CorporateHeader } from "@/components/corporate/CorporateHeader";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { QuoteModal } from "@/components/corporate/QuoteModal";
import {
  Thermometer,
  Truck,
  ShieldCheck,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Compass,
  FileText,
} from "lucide-react";

export default function SolutionsPage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<string | undefined>();

  const openQuote = (prod?: string) => {
    setQuoteProduct(prod);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <CorporateHeader onOpenQuote={openQuote} />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#161513] via-[#1A1917] to-[#22201D] text-white py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
            ENTERPRISE COLD CHAIN SOLUTIONS
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Specialized Visibility Across Every Critical Supply Chain Node
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            From deep-freeze cryogenic pharmaceuticals to perishable dairy logistics, GLACIX pairs custom
            hardware sensors with intelligent anomaly monitoring.
          </p>
        </div>
      </section>

      {/* Solution 1: Cold Chain & Warehouse */}
      <section id="warehouse" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-mono font-bold text-sky-700">
                <Thermometer className="w-3.5 h-3.5" />
                FACILITY & COLD STORAGE
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Cold Chain & Warehouse Monitoring
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Large cold-storage rooms and multi-tier distribution warehouses suffer from micro-climates,
                door seal leaks, and compressor cycling failures. GLACIX deploys wireless mesh networks across
                your facility to continuously map thermal stratification.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>GLACIX Anchor gateways connect up to 128 multi-tier sensor probes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Identifies dead air zones and refrigeration flow blockages before stock spoils</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Local GLACIX Alert strobe & audio siren warns warehouse floor operators</span>
                </div>
              </div>
              <button
                onClick={() => openQuote("Warehouse Monitoring Solution")}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
              >
                Inquire About Warehouse Mesh
              </button>
            </div>
            <div className="lg:col-span-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 text-slate-800 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-xs font-mono">
                <span className="font-bold text-slate-900">CHICAGO CENTRAL DEPOT #04</span>
                <span className="text-emerald-600 font-bold">128 SENSORS ONLINE</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-mono block">FREEZER ZONE A</span>
                  <span className="text-xl font-bold font-mono text-slate-900">-22.1°C</span>
                  <span className="text-[10px] text-emerald-600 block">±0.2°C stability</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-mono block">COOLER ZONE B</span>
                  <span className="text-xl font-bold font-mono text-slate-900">+3.4°C</span>
                  <span className="text-[10px] text-emerald-600 block">Within 2°C to 4°C band</span>
                </div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-600">
                Automated 24/7 logging meets FDA Food Safety Modernization Act (FSMA) requirements with
                instant PDF compliance export.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution 2: Refrigerated Transport */}
      <section id="transport" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 bg-white border border-slate-200 rounded-2xl p-6 text-slate-800 space-y-3 shadow-sm">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-xs font-mono">
                <span className="font-bold text-slate-900">IN-TRANSIT REEFER #TRK-901</span>
                <span className="text-emerald-600 font-bold">GPS LOCK • LIVE</span>
              </div>
              <div className="p-4 bg-slate-900 text-white rounded-xl font-mono text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Payload Temp:</span>
                  <span className="text-emerald-400 font-bold">-18.3°C (Target: -18°C)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Reefer Compressor:</span>
                  <span className="text-white font-bold">ACTIVE (100% Load)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Door Sensor:</span>
                  <span className="text-white">Closed (Last open: 2h 45m ago)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Arrival:</span>
                  <span className="text-sky-400 font-bold">16:45 CST (On Schedule)</span>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                Cellular 4G LTE-M tracker switches automatically to offline internal storage when travelling
                through tunnels or remote dead zones, uploading all backlogged points immediately upon reconnect.
              </p>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono font-bold text-emerald-700">
                <Truck className="w-3.5 h-3.5" />
                INTERMODAL & FLEET TELEMATICS
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Refrigerated Transport Monitoring
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether managing 10 regional delivery vans or hundreds of interstate 53ft reefer trailers, GLACIX
                provides continuous live visibility. Monitor cargo temperatures, track vehicle speeds, and detect
                excessive door-open events during multi-drop urban delivery routes.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Real-time GPS tracking combined with internal cargo air temperature</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Light sensor records exact timestamp and location of every door opening</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Instant driver notification via SMS if cargo enters thermal excursion zone</span>
                </div>
              </div>
              <button
                onClick={() => openQuote("Transport Monitoring Solution")}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
              >
                Inquire About Transport Solution
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solution 3: Dairy & Frozen Food */}
      <section id="dairy-frozen" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-mono font-bold text-indigo-700">
                <ShieldCheck className="w-3.5 h-3.5" />
                TEXTURE & EMULSION PROTECTION
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Dairy & Frozen Food Monitoring
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ice cream, butter, pasteurized milk, and frozen meat have tight thermal tolerance windows. Even
                small temperature variations that don&apos;t cause total thaw can break emulsions, generate ice crystals,
                and ruin consumer mouthfeel.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Deep frozen thermal detection down to -30°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Thermal oscillation algorithms flag frequent defrost cycles</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Shelf-life degradation estimates based on cumulative thermal exposure</span>
                </div>
              </div>
              <button
                onClick={() => openQuote("Dairy & Frozen Food Solution")}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
              >
                Inquire About Dairy Solution
              </button>
            </div>
            <div className="lg:col-span-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 text-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 font-mono uppercase">
                Emulsion Thermal Stability Curve
              </h4>
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600">Ice Cream Core Stability:</span>
                  <span className="text-emerald-600 font-bold font-mono">OPTIMAL (-21.2°C)</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full w-[85%]" />
                </div>
                <p className="text-[11px] text-slate-500 pt-1">
                  Protects premium brand integrity by proving unbroken cold chain to high-end grocery retailers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution 4: Pharmaceutical Cold Chain */}
      <section id="pharmaceutical" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 bg-white border border-slate-200 rounded-2xl p-6 text-slate-800 space-y-4 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-mono">
                <span className="font-bold text-slate-900">VACCINE COLD SHIPMENT #PH-4410</span>
                <span className="text-cyan-600 font-bold bg-cyan-50 px-2 py-0.5 rounded">21 CFR PART 11</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl flex justify-between">
                  <span className="text-slate-600">Storage Specification:</span>
                  <span className="font-mono font-bold text-slate-900">+2.0°C to +8.0°C</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl flex justify-between">
                  <span className="text-slate-600">Current Sensor Temp:</span>
                  <span className="font-mono font-bold text-emerald-600">+4.12°C</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl flex justify-between">
                  <span className="text-slate-600">Calculated MKT (Mean Kinetic):</span>
                  <span className="font-mono font-bold text-slate-900">+4.25°C</span>
                </div>
              </div>
              <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-xl text-[11px] text-cyan-900">
                Digitally signed audit log with cryptographic hash. Validated for submission to FDA and European
                Medicines Agency (EMA).
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-mono font-bold text-cyan-800">
                <Thermometer className="w-3.5 h-3.5" />
                BIOLOGICS & LIFE SCIENCES
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Pharmaceutical Cold Chain Monitoring
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Biologics, vaccines, insulin, and blood plasma are sensitive to both heat and freezing. An undetected
                temperature drop to 0°C can denature proteins just as easily as an excursion above +8°C.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Ultra-precise Pt100/Pt1000 Class A sensors with 3-point calibration certificates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Cryogenic liquid nitrogen monitoring down to -80°C and -196°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Granular electronic audit trail with multi-factor authorized sign-offs</span>
                </div>
              </div>
              <button
                onClick={() => openQuote("Pharmaceutical Biologics Solution")}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
              >
                Inquire About Pharma Solution
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solution 5: Food Supply Chain AI */}
      <section id="food-supply" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-mono font-bold text-[#FF6000]">
            <Sparkles className="w-3.5 h-3.5" />
            AI-POWERED PREDICTION
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Food Supply Chain Intelligence
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            GLACIX Intelligence analyzes sensor streams in real time. By correlating historical thermal insulation
            rates with external weather forecasts and traffic delays, our models compute a dynamic 0–100 risk score
            for every in-transit shipment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-6">
            <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Thermal Inertia Modeling</h4>
              <p className="text-xs text-slate-600">
                Predicts heat intrusion curve if reefer compressor fails, calculating exact minutes remaining before
                critical threshold is breached.
              </p>
            </div>
            <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Door Activity Correlation</h4>
              <p className="text-xs text-slate-600">
                Differentiates between brief legitimate loading openings and extended door ajar incidents causing
                micro-thawing.
              </p>
            </div>
            <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Automated Triage</h4>
              <p className="text-xs text-slate-600">
                Ranks active fleet shipments by urgency, allowing dispatchers to focus attention on at-risk loads.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CorporateFooter />
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} initialProduct={quoteProduct} />
    </div>
  );
}
