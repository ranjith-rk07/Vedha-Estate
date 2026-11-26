
"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Award, Building2, Users } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

export function PromotionalBanner() {
  return (
    <section
      id="about"
      className="w-full relative min-h-[580px] sm:min-h-[640px] flex items-center bg-[#141518] overflow-hidden"
    >
      {/* 6K High-Res Full-Width Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/banner/grounded-in-chennai.jpg"
          alt="Grounded in Chennai"
          fill
          priority
          className="object-cover object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent sm:w-3/4 md:w-3/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent sm:hidden" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full text-white">
        <div className="max-w-2xl">
          <MotionReveal delay={0}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[#E2BA88] text-xs font-semibold tracking-wider uppercase mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RERA Approved & Certified</span>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1]">
              Grounded in{" "}
              <span className="text-[#E2BA88]">Chennai.</span>
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.15}>
            <p className="mt-4 text-base sm:text-lg text-stone-200 font-normal leading-relaxed max-w-xl">
              Deeply connected to the city&apos;s rich cultural heritage, coastal breezes, and tropical
              climate. For over a decade, we have helped discerning families build sanctuaries of
              calm that endure for generations.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.2} className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
            <div>
              <div className="flex items-center text-[#E2BA88] mb-1">
                <Award className="w-4 h-4 mr-1.5" />
                <span className="text-xs uppercase tracking-wider text-stone-300 font-medium">Excellence</span>
              </div>
              <p className="text-3xl sm:text-4xl font-light text-white">15+ <span className="text-lg font-normal text-[#E2BA88]">Years</span></p>
              <p className="text-xs text-stone-400 mt-0.5">Of Architectural Design</p>
            </div>

            <div>
              <div className="flex items-center text-[#E2BA88] mb-1">
                <Building2 className="w-4 h-4 mr-1.5" />
                <span className="text-xs uppercase tracking-wider text-stone-300 font-medium">Delivered</span>
              </div>
              <p className="text-3xl sm:text-4xl font-light text-white">45+ <span className="text-lg font-normal text-[#E2BA88]">Projects</span></p>
              <p className="text-xs text-stone-400 mt-0.5">Across Chennai & ECR</p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center text-[#E2BA88] mb-1">
                <Users className="w-4 h-4 mr-1.5" />
                <span className="text-xs uppercase tracking-wider text-stone-300 font-medium">Satisfaction</span>
              </div>
              <p className="text-3xl sm:text-4xl font-light text-white">98.5<span className="text-lg font-normal text-[#E2BA88]">%</span></p>
              <p className="text-xs text-stone-400 mt-0.5">Client Delight Rate</p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.25} className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold tracking-wide bg-[#B4654A] text-white hover:bg-[#9E553D] shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-95 group"
            >
              <span>Schedule a Private Consultation</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
