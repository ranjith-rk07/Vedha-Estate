"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";
import { MotionReveal } from "./MotionReveal";

export function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIdx((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const testimonial = testimonialsData[currentIdx];

  return (
    <section id="testimonials" className="py-28 bg-[#EFECE5] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <MotionReveal delay={0}>
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">
              Testimonials
            </p>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#141518] tracking-tight">
              Words from our{" "}
              <span className="text-[#84533C]">
                homeowners.
              </span>
            </h2>
          </MotionReveal>
        </div>

        {/* Centered Testimonial Card on Warm Beige Background */}
        <MotionReveal delay={0.2}>
          <div className="relative rounded-3xl bg-white border border-stone-200/80 p-8 sm:p-14 shadow-xs max-w-3xl mx-auto">
            {/* Quotation Mark Icon */}
            <div className="w-12 h-12 rounded-full bg-[#FAF8F5] flex items-center justify-center mx-auto mb-6 text-[#84533C]">
              <Quote className="w-6 h-6 fill-current opacity-85" />
            </div>

            {/* Testimonial Quote with Fade Animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {/* 5-Star Rating */}
                <div className="flex items-center justify-center space-x-1 mb-5 text-amber-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-lg sm:text-2xl font-normal text-stone-800 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full bg-[#141518] text-white flex items-center justify-center font-medium text-sm mb-2.5">
                    {testimonial.avatarInitials}
                  </div>
                  <h4 className="text-base font-semibold text-stone-900">
                    {testimonial.author}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-500 font-normal mt-0.5">
                    {testimonial.role} • <span className="text-[#84533C] font-medium">{testimonial.project}</span> ({testimonial.location})
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Minimal Carousel Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-stone-700 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex space-x-1.5">
                {testimonialsData.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      currentIdx === i ? "w-6 bg-[#84533C]" : "w-1.5 bg-stone-300"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-stone-700 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
