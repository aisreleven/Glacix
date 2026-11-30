"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CorporateHeader } from "@/components/corporate/CorporateHeader";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { QuoteModal } from "@/components/corporate/QuoteModal";
import {
  Mail,
  Phone,
  Building2,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Headphones,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

export default function ContactPage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "Pharmaceutical Cold Chain",
    product: "GLACIX Go",
    fleetSize: "10 - 50 vehicles",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim()) {
      setError("Please complete all required fields: Full Name, Company Name, and Business Email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError("Please enter a valid business email address (e.g., name@company.com).");
      return;
    }

    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <CorporateHeader onOpenQuote={() => setIsQuoteOpen(true)} />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#161513] via-[#1A1917] to-[#22201D] text-white py-16 sm:py-24 border-b border-white/10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
            CONTACT & COMMERCIAL INQUIRY
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Connect with GLACIX Solutions & Hardware Engineers
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Have questions about sensor specifications, carrier connectivity, or enterprise API integration?
            Our cold-chain technical team is ready to assist.
          </p>
        </div>
      </section>

      {/* Main Form and Contact Details */}
      <section className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Information & Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                  DIRECT CHANNELS
                </span>
                <h2 className="text-2xl font-black text-slate-900">
                  Global Enterprise Operations
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We work with enterprise shippers, 3PL logistics carriers, and pharmaceutical manufacturers
                  globally.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 text-[#FF6000] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Commercial Quotations & Sales</h3>
                    <p className="text-slate-600 font-mono mt-0.5">sales@glacix.com</p>
                    <p className="text-[11px] text-slate-500 mt-1">Response time: &lt; 24 hours</p>
                  </div>
                </div>

                <div id="support" className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Technical Support & Sensor Diagnostics</h3>
                    <p className="text-slate-600 font-mono mt-0.5">support@glacix.com</p>
                    <p className="text-[11px] text-slate-500 mt-1">24/7 critical tier 1 escalation available</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Toll-Free Enterprise Hotline</h3>
                    <p className="text-slate-600 font-mono mt-0.5">+1 (800) 555-GLACIX</p>
                    <p className="text-[11px] text-slate-500 mt-1">Mon - Fri: 8:00 AM – 6:00 PM CST</p>
                  </div>
                </div>
              </div>

              {/* Control Tower Direct Access Link */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-2">
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
                  EXISTING CUSTOMER PORTAL
                </span>
                <p className="text-xs text-slate-300">
                  Already a GLACIX customer? Sign in directly to your fleet monitoring dashboard.
                </p>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#FF6000] hover:underline pt-1"
                >
                  Access Control Tower Sign In <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Quotation & Inquiry Form */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Inquiry Submitted Successfully</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our enterprise hardware
                    team has received your inquiry for <strong className="text-slate-900">{formData.company}</strong>.
                    We will send a customized proposal to <strong className="text-slate-900">{formData.email}</strong>.
                  </p>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-500 max-w-md mx-auto text-left space-y-1">
                    <p className="font-semibold text-slate-700">✓ Form Validation Passed</p>
                    <p className="text-[11px] text-slate-500">
                      Simulation Notice: This form demonstration runs in evaluated client mode without dispatching real live emails until backend Stage 3 integration.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] text-white text-xs font-bold"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 mb-2">
                    <h3 className="text-xl font-bold text-slate-900">Request a Customized Quote</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Fill out the form below and an engineer will prepare a device quote based on your fleet size.
                    </p>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Rivera"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Acme Cold Logistics"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Business Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@acmecold.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Industry Vertical</label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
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
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Product Focus</label>
                      <select
                        value={formData.product}
                        onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                      >
                        <option value="GLACIX Go (Cellular Tracker)">GLACIX Go (Cellular Tracker)</option>
                        <option value="GLACIX Anchor (Warehouse Mesh)">GLACIX Anchor (Warehouse Mesh)</option>
                        <option value="GLACIX Lite (USB Logger)">GLACIX Lite (USB Logger)</option>
                        <option value="GLACIX Probe (Pt100 Cryo)">GLACIX Probe (Pt100 Cryo)</option>
                        <option value="GLACIX Alert (Audio/Strobe)">GLACIX Alert (Audio/Strobe)</option>
                        <option value="Complete Enterprise Package">Complete Enterprise Package</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Message or Requirements</label>
                    <textarea
                      rows={3}
                      placeholder="Specify your temperature thresholds, monthly shipment volume, or trial timeframe..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#FF6000]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      ⚡ 24-hour guarantee on business proposals.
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

      <CorporateFooter />
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </div>
  );
}
