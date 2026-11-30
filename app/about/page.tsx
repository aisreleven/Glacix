"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CorporateHeader } from "@/components/corporate/CorporateHeader";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { QuoteModal } from "@/components/corporate/QuoteModal";
import {
  Layers,
  ShieldCheck,
  Cpu,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  BookOpen,
  FileText,
  Lock,
  Globe,
} from "lucide-react";

export default function AboutPage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does GLACIX hardware maintain cellular connectivity across international borders?",
      a: "GLACIX Go devices feature integrated global multi-network eSIM technology that roams across 160+ countries and 500+ cellular carriers automatically. When entering rural areas or maritime transit, internal memory caches up to 10,000 readings and uploads all data seamlessly upon regaining cellular signal.",
    },
    {
      q: "Does GLACIX comply with FDA 21 CFR Part 11 and Good Distribution Practice (GDP)?",
      a: "Yes. GLACIX software incorporates immutable cryptographic audit trails, electronic signature authorizations, granular role-based permissions, and time-stamped telemetry logs required for biological pharmaceutical compliance.",
    },
    {
      q: "How long does the battery last on GLACIX sensor devices inside sub-zero temperatures?",
      a: "GLACIX Go features high-density Lithium Thionyl Chloride (Li-SOCl2) battery chemistry optimized for sub-zero operation, providing up to 90 days of continuous reporting at -20°C on standard 15-minute telemetry intervals. Stationary GLACIX Anchor sensors run for up to 5 years on a single coin battery.",
    },
    {
      q: "Can we integrate GLACIX telemetry into our existing ERP, TMS, or SAP systems?",
      a: "Yes. The GLACIX platform is built with an API-first architecture. We provide RESTful webhooks and JSON endpoints to stream live temperature, humidity, and location telemetry directly into your Transportation Management System (TMS) or enterprise database.",
    },
    {
      q: "What is the difference between GLACIX Go and GLACIX Lite?",
      a: "GLACIX Go is an active real-time IoT device equipped with 4G LTE-M, GPS, and continuous cloud connectivity. GLACIX Lite is an offline data logger designed for cost-effective single-leg shipments (such as air cargo) where USB connection at destination generates an unalterable PDF/CSV record.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <CorporateHeader onOpenQuote={() => setIsQuoteOpen(true)} />

      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-[#161513] via-[#1A1917] to-[#22201D] text-white py-16 sm:py-24 border-b border-white/10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
            ABOUT GLACIX TECHNOLOGIES
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Pioneering Intelligent Cold Chain Infrastructure
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            GLACIX combines proprietary industrial IoT hardware, resilient cloud architecture, and specialized
            artificial intelligence to ensure complete temperature integrity from origin to destination.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                OUR MISSION
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                Eliminating Spoilage and Temperature Excursions Globally
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Over 30% of temperature-sensitive pharmaceuticals and perishable food items suffer quality degradation
                during transit due to undetected cold chain excursions. Our mission is to transform passive monitoring
                into active prevention through reliable real-time telemetry and predictive intelligence.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-bold">
                OUR VISION
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                A Connected, Zero-Loss Cold Chain Ecosystem
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We envision a future where every cold room, reefer container, and critical medicine consignment is
                continuously connected, audited, and protected. By unifying hardware engineering with cloud software,
                GLACIX sets the benchmark for global supply chain resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Philosophy: Hardware + Software + AI */}
      <section id="technology" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              OUR ARCHITECTURAL PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Hardware + Cloud Software + Specialized AI
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Most providers specialize in only one piece of the puzzle: a sensor manufacturer who writes rudimentary
              software, or a software vendor struggling with third-party hardware integration. GLACIX designs all three
              layers in concert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-2">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">1. Precision Hardware</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Custom firmware, calibrated Class A thermal probes, sub-zero battery chemistries, and global roaming
                eSIM integration built to withstand mechanical vibration and deep freeze.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-2">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">2. Control Tower Cloud</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-throughput telemetry ingestion, sub-second alert dispatching, multi-tenant organization
                isolation, and comprehensive reporting interfaces accessible worldwide.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF6000] mb-2">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">3. Predictive Intelligence</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Thermal inertia decay modeling, route delay risk assessment, and door-opening heat gain estimation
                alerting teams hours before an excursion occurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Standards */}
      <section id="compliance" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                AUDIT & COMPLIANCE RIGOR
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Validated for Regulatory Audits
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                GLACIX systems are engineered to satisfy stringent healthcare, pharmaceutical, and food safety
                mandates worldwide.
              </p>
              <div className="space-y-3 pt-2 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">FDA 21 CFR Part 11:</strong> Electronic signatures,
                    tamper-evident audit trails, and strict role permissions.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">EU GDP (Good Distribution Practice):</strong> Validated
                    chain of custody from manufacturing facility to patient bedside.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">HACCP & FSMA:</strong> Automated critical control point (CCP)
                    logging for perishable food storage.
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#161513] text-white p-8 rounded-3xl space-y-4">
              <h4 className="text-base font-bold font-mono text-[#FF6000]">DIGITAL AUDIT TRAIL ARCHITECTURE</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every sensor reading transmitted to GLACIX is cryptographically hashed with device serial numbers,
                UTC timestamps, and cellular cell tower coordinates. Excursion reports cannot be altered or deleted.
              </p>
              <div className="p-4 bg-black/40 border border-white/10 rounded-xl text-xs font-mono text-slate-400 space-y-1">
                <p>Telemetry Signature: SHA256(device_id + timestamp + temp)</p>
                <p className="text-emerald-400">Status: CRYPTOGRAPHICALLY VALIDATED</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources & Technical Documentation */}
      <section id="resources" className="py-20 bg-white border-b border-slate-200">
        <div id="documentation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              KNOWLEDGE BASE & SPECIFICATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Resources, Guides & Hardware Documentation
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Access technical architecture whitepapers, sensor pinout manuals, and cold chain regulatory compliance checklists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4 hover:border-[#FF6000]/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#FF6000]">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Cold Chain GDP Playbook</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Step-by-step guidance on temperature mapping, Mean Kinetic Temperature (MKT) calculation formulas, and validation protocols.
              </p>
              <Link
                href="/about#compliance"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6000] hover:underline"
              >
                Review Compliance Framework <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4 hover:border-sky-500/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Hardware Datasheets & API</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pinout schematics, RF transmission power profiles, battery life calculation charts, and MQTT/REST telemetry payload schemas.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:underline"
              >
                Explore Sensor Products <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Operational Deployment FAQ</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Answers to common enterprise questions regarding battery longevity, magnetic mounting in reefers, and cellular roaming.
              </p>
              <Link
                href="/about#faq"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
              >
                View Frequently Asked Questions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Accordion */}
      <section id="faq" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Everything You Need to Know About Deploying GLACIX
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4"
                >
                  <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                  <span className="text-xs font-mono text-[#FF6000]">
                    {openFaq === idx ? "−" : "+"}
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CorporateFooter />
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </div>
  );
}
