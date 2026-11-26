"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, CheckCircle } from "lucide-react";
import { processSteps } from "@/data/process";
import { MotionReveal } from "./MotionReveal";

export function ServicesAccordion() {
  const [activeStepId, setActiveStepId] = useState<string>("step-1");

  const toggleStep = (id: string) => {
    setActiveStepId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="process" className="py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Architectural Studio Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <MotionReveal delay={0}>
              <div className="relative h-[420px] sm:h-[480px] w-full rounded-3xl overflow-hidden shadow-md bg-stone-100 group">
                <Image
                  src="/images/process/architectural-studio.png"
                  alt="Vedha Architectural Studio"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium text-white mb-2 inline-block">
                    Architectural Studio
                  </span>
                  <h4 className="text-lg font-medium text-white">Vedha Studio of Architecture</h4>
                  <p className="text-xs text-stone-300 font-normal mt-0.5">
                    Model making, bioclimatic simulations & material prototyping
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Clean Minimal Expandable Accordion without bulky cards */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0}>
              <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">
                Our Methodology
              </p>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-semibold text-[#141518] tracking-tight leading-tight">
                From plan to{" "}
                <span className="text-[#84533C]">
                  handover.
                </span>
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <p className="mt-3 text-stone-600 text-base sm:text-lg font-normal leading-relaxed mb-8">
                An uncompromised journey of architectural precision, transparent communication, and meticulous craftsmanship at every step.
              </p>
            </MotionReveal>

            {/* Simple Expandable Accordion with clean row separators */}
            <div className="border-t border-stone-200">
              {processSteps.map((step) => {
                const isOpen = activeStepId === step.id;

                return (
                  <div key={step.id} className="border-b border-stone-200">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 focus:outline-none group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-4 sm:gap-6">
                        <span className="font-mono text-sm sm:text-base font-semibold text-[#84533C]">
                          {step.number}
                        </span>
                        <h3 className="text-lg sm:text-xl font-medium text-[#141518] group-hover:text-[#B4654A] transition-colors">
                          {step.title}
                        </h3>
                      </div>

                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-stone-500 group-hover:text-[#141518] transition-colors shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                              height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                              opacity: { duration: 0.25, delay: 0.05 },
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.25, ease: "easeInOut" },
                              opacity: { duration: 0.15 },
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-9 sm:pl-12 pr-4">
                            <p className="text-sm sm:text-base text-stone-600 font-normal leading-relaxed">
                              {step.description}
                            </p>

                            <div className="mt-4 pt-3 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {step.deliverables.map((item) => (
                                <div
                                  key={item}
                                  className="flex items-center text-xs text-stone-600"
                                >
                                  <CheckCircle className="w-3.5 h-3.5 text-[#B4654A] mr-2 shrink-0" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
