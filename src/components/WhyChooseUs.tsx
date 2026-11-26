"use client";

import React from "react";
import {
  Wind,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  TrendingUp,
  LucideIcon,
} from "lucide-react";
import { principlesData } from "@/data/principles";
import { MotionReveal } from "./MotionReveal";

const iconMap: Record<string, LucideIcon> = {
  Wind,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  TrendingUp,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <MotionReveal delay={0}>
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">
              Our Principles
            </p>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#141518] tracking-tight leading-tight">
              What you can{" "}
              <span className="text-[#84533C]">
                expect.
              </span>
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.15}>
            <p className="mt-3 text-stone-600 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
              We anchor our architectural practice on integrity, climate responsiveness, and
              uncompromising execution standards across every square foot we build.
            </p>
          </MotionReveal>
        </div>

        {/* 5 Benefit Items in a Horizontal Layout with Divider Lines, without card backgrounds */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-stone-200">
          {principlesData.map((item, idx) => {
            const Icon = iconMap[item.iconName] || Sparkles;

            return (
              <MotionReveal key={item.id} delay={idx * 0.08} className="lg:px-6 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#84533C]" />
                  </div>

                  <h3 className="text-lg font-medium text-[#141518] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-200/60 flex items-center text-[11px] font-semibold text-[#84533C] uppercase tracking-wider">
                  <span>0{idx + 1} • Standard</span>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
