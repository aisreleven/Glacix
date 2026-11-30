"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Send, Building2, Mail, Phone, User, MessageSquare } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
}

export function QuoteModal({ isOpen, onClose, initialProduct }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "Pharmaceutical Cold Chain",
    product: initialProduct || "GLACIX Go",
    fleetSize: "10 - 50 vehicles",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim()) {
      setError("Please fill in your name, company, and business email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError("Please provide a valid business email address (e.g., name@company.com).");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-xl bg-[#1A1917] border border-white/10 rounded-2xl shadow-2xl text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#141312]">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#FF6000] uppercase font-semibold">
              GLACIX COMMERCIAL INQUIRY
            </span>
            <h3 className="text-lg font-bold text-white">Request a Hardware & Platform Quote</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">Quote Request Received</h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{formData.name}</strong> from{" "}
                <strong className="text-white">{formData.company}</strong>. Our enterprise cold chain
                hardware and solutions team will reach out to{" "}
                <strong className="text-white">{formData.email}</strong> within 1 business day with a
                tailored hardware package and software proposal.
              </p>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs text-slate-400 max-w-sm mx-auto">
                Selected Product: <span className="text-orange-400 font-semibold">{formData.product}</span> •{" "}
                Industry: <span className="text-slate-200">{formData.industry}</span>
              </div>
              <p className="text-[11px] text-slate-400 italic">
                * Simulated Demo Mode: Enquiry verified and validated locally.
              </p>
              <button
                onClick={handleReset}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white font-semibold text-sm transition-transform active:scale-95"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Tell us about your refrigerated fleet, cold-room storage, or pharmaceutical shipping
                requirements. We provide customized sensor hardware packages and multi-tenant cloud telemetry.
              </p>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-black/40 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Company Name *</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Acme Cold Logistics"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-black/40 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Business Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="alex@acmecold.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-black/40 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-black/40 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Industry Vertical</label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-3 py-2 bg-[#141312] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors cursor-pointer"
                  >
                    <option value="Pharmaceutical Cold Chain">Pharmaceutical Cold Chain</option>
                    <option value="Food Transportation">Food Transportation</option>
                    <option value="Dairy & Frozen Food">Dairy & Frozen Food</option>
                    <option value="Cold Storage & Warehousing">Cold Storage & Warehousing</option>
                    <option value="Other Industry">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Primary Hardware Focus</label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full px-3 py-2 bg-[#141312] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors cursor-pointer"
                  >
                    <option value="GLACIX Go (Shipment IoT Tracker)">GLACIX Go (Shipment Tracker)</option>
                    <option value="GLACIX Anchor (Warehouse Gateway)">GLACIX Anchor (Warehouse Gateway)</option>
                    <option value="GLACIX Lite (Offline Data Logger)">GLACIX Lite (Offline Logger)</option>
                    <option value="GLACIX Probe (Precision Sensor)">GLACIX Probe (External Sensor)</option>
                    <option value="GLACIX Alert (Visual/Audio Alarm)">GLACIX Alert (Alarm System)</option>
                    <option value="Complete Enterprise Package">Complete Enterprise Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Estimated Fleet / Storage Scope</label>
                <select
                  value={formData.fleetSize}
                  onChange={(e) => setFormData({ ...formData, fleetSize: e.target.value })}
                  className="w-full px-3 py-2 bg-[#141312] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors cursor-pointer"
                >
                  <option value="Under 10 monitoring points">Under 10 monitoring points</option>
                  <option value="10 - 50 vehicles / rooms">10 - 50 vehicles / cold rooms</option>
                  <option value="50 - 250 enterprise units">50 - 250 enterprise units</option>
                  <option value="250+ global fleet deployment">250+ global fleet deployment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Special Requirements or Message</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <textarea
                    rows={3}
                    placeholder="Tell us about your temperature ranges, compliance needs (GDP, FDA 21 CFR Part 11), or specific route challenges..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-black/40 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#FF6000] transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-white/10">
                <span className="text-[11px] text-slate-400">
                  ⚡ Guaranteed response within 24 hours.
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-full border border-white/10 text-xs font-medium text-slate-300 hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Submit Request
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
