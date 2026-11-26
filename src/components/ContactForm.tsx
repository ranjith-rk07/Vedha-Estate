"use client";

import React, { useState, useEffect } from "react";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { MotionReveal } from "./MotionReveal";

interface ContactFormProps {
  selectedProperty?: string;
}

export function ContactForm({ selectedProperty = "" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interest: selectedProperty || "The Veranda House",
    timeline: "Within 3 Months",
    message: "",
  });

  useEffect(() => {
    if (selectedProperty) {
      setFormData((prev) => ({ ...prev, interest: selectedProperty }));
    }
  }, [selectedProperty]);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields.");
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    setStatus("submitting");

    setTimeout(() => {
      setStatus("success");
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      interest: "The Veranda House",
      timeline: "Within 3 Months",
      message: "",
    });
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <section id="contact" className="py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading and Direct Contact Info */}
          <div className="lg:col-span-5">
            <MotionReveal delay={0}>
              <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">
                Start a Conversation
              </p>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-semibold text-[#141518] tracking-tight leading-tight">
                Let&apos;s talk about{" "}
                <span className="text-[#84533C]">
                  your plans.
                </span>
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <p className="mt-3 text-stone-600 text-base sm:text-lg font-normal leading-relaxed">
                Whether you are seeking an existing residence, planning a bespoke private villa, or
                exploring joint development opportunities, our architectural advisory team is ready
                to assist you.
              </p>
            </MotionReveal>

            {/* Direct Contact Details */}
            <div className="mt-8 space-y-4">
              <MotionReveal delay={0.2}>
                <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-[#84533C] shrink-0 mt-0.5">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-semibold text-stone-400">Call Us Directly</h4>
                    <a
                      href="tel:+914448923400"
                      className="text-base font-semibold text-stone-900 hover:text-[#B4654A] transition-colors block"
                    >
                      +91 (044) 4892 3400
                    </a>
                    <span className="text-xs text-stone-500 font-normal">Direct line to Developer Sales Desk</span>
                  </div>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.25}>
                <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-[#84533C] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-semibold text-stone-400">Email Inquiry</h4>
                    <a
                      href="mailto:inquiry@vedhahomes.com"
                      className="text-base font-semibold text-stone-900 hover:text-[#B4654A] transition-colors block"
                    >
                      inquiry@vedhahomes.com
                    </a>
                    <span className="text-xs text-stone-500 font-normal">Replies typically within 4 business hours</span>
                  </div>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.3}>
                <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-[#84533C] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-semibold text-stone-400">Design Studio & Office</h4>
                    <p className="text-sm font-semibold text-stone-900">
                      No. 42, Poes Garden, Chennai 600086
                    </p>
                    <p className="text-xs text-stone-500 font-normal mt-0.5 flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-stone-400" />
                      Monday – Saturday: 9:00 AM – 6:30 PM IST
                    </p>
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0.15}>
              <div className="rounded-3xl bg-white border border-stone-200 p-7 sm:p-9 shadow-xs">
                {status === "success" ? (
                  <div className="py-10 text-center">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3.5">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-medium text-stone-900">Thank You for Inquiring</h3>
                    <p className="mt-2.5 text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                      We have received your details for <strong>{formData.interest}</strong>. Our
                      Senior Architectural Consultant will contact you within 24 hours with project
                      dossiers and layout plans.
                    </p>
                    <button
                      onClick={handleReset}
                      className="mt-6 px-6 py-2.5 rounded-full bg-[#141518] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B4654A] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="border-b border-stone-100 pb-3">
                      <h3 className="text-lg font-semibold text-stone-900">Property Inquiry & Consultation</h3>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Please provide your details and our team will arrange a private presentation.
                      </p>
                    </div>

                    {status === "error" && (
                      <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Meenakshi Sundaram"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-stone-50 border border-stone-200 focus:border-[#B4654A] focus:bg-white text-stone-900 text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +91 98401 23456"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-stone-50 border border-stone-200 focus:border-[#B4654A] focus:bg-white text-stone-900 text-sm focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. meenakshi@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-stone-50 border border-stone-200 focus:border-[#B4654A] focus:bg-white text-stone-900 text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 mb-1">
                          Interested In
                        </label>
                        <select
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-stone-50 border border-stone-200 focus:border-[#B4654A] focus:bg-white text-stone-900 text-sm focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="The Veranda House">The Veranda House (ECR)</option>
                          <option value="Adyar Park Residences">Adyar Park Residences (Adyar)</option>
                          <option value="Palm Court Villa">Palm Court Villa (Kotturpuram)</option>
                          <option value="Meridian Workspaces">Meridian Workspaces (OMR)</option>
                          <option value="Meadow Plots">Meadow Plots (Kovalam, ECR)</option>
                          <option value="Garden View Apartments">Garden View Apartments (Anna Nagar)</option>
                          <option value="Custom Villa Development">Bespoke Architectural Build</option>
                          <option value="Joint Development">Joint Development Proposal</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Message / Custom Requirements
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your preferred layout, family size, or any specific architectural features..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-stone-50 border border-stone-200 focus:border-[#B4654A] focus:bg-white text-stone-900 text-sm focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-3.5 rounded-full bg-[#141518] hover:bg-[#B4654A] text-white font-medium text-sm tracking-wide transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
