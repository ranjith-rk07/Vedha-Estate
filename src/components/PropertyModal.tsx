"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Maximize2,
  Bed,
  Bath,
  CheckCircle2,
  Calendar,
  FileCheck,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
} from "lucide-react";
import { Property } from "@/types";

interface PropertyModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onInquire: (propertyName: string) => void;
}

export function PropertyModal({ property, isOpen, onClose, onInquire }: PropertyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!property) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col"
          >
            {/* Modal Header Bar with Close Button */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all duration-200 backdrop-blur-md shadow-lg"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="overflow-y-auto">
              {/* Feature Hero Image */}
              <div className="relative h-72 sm:h-96 w-full bg-stone-100">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#B4654A] text-white">
                      {property.categoryBadge}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/50 backdrop-blur-md text-stone-200">
                      {property.possession}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-light tracking-tight">{property.name}</h2>
                  <p className="text-stone-300 text-sm mt-1 flex items-center">
                    <MapPin className="w-4 h-4 mr-1 text-[#E2BA88]" />
                    {property.location}
                  </p>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 space-y-8">
                {/* Highlights Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <div>
                    <span className="text-xs text-stone-500 font-medium block">Starting Price</span>
                    <span className="text-xl sm:text-2xl font-semibold text-[#B4654A]">{property.price}</span>
                  </div>
                  <div>
                    <span className="text-xs text-stone-500 font-medium block">Total Area</span>
                    <span className="text-base sm:text-lg font-medium text-stone-900 flex items-center mt-1">
                      <Maximize2 className="w-4 h-4 mr-1.5 text-stone-400" />
                      {property.area}
                    </span>
                  </div>
                  {property.bedrooms && (
                    <div>
                      <span className="text-xs text-stone-500 font-medium block">Configuration</span>
                      <span className="text-base sm:text-lg font-medium text-stone-900 flex items-center mt-1">
                        <Bed className="w-4 h-4 mr-1.5 text-stone-400" />
                        {property.bedrooms}
                      </span>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div>
                      <span className="text-xs text-stone-500 font-medium block">Bathrooms</span>
                      <span className="text-base sm:text-lg font-medium text-stone-900 flex items-center mt-1">
                        <Bath className="w-4 h-4 mr-1.5 text-stone-400" />
                        {property.bathrooms}
                      </span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">Architectural Concept & Details</h3>
                  <p className="text-stone-600 leading-relaxed font-light text-sm sm:text-base">
                    {property.description}
                  </p>
                </div>

                {/* Key Specifications Grid */}
                <div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-3">Project Specifications</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {property.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200/60 text-xs sm:text-sm"
                      >
                        <span className="text-stone-500">{spec.label}</span>
                        <span className="font-medium text-stone-900 text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-3">Amenities & Features</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {property.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center text-xs sm:text-sm text-stone-700 bg-white p-2.5 rounded-lg border border-stone-200/80 shadow-2xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#B4654A] mr-2 shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floor Plan & Approvals */}
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-stone-900">RERA Approved Property</p>
                      <p className="text-xs font-mono text-stone-500 mt-0.5">{property.reraNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-[#B4654A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-stone-900">Floor Plan Layout</p>
                      <p className="text-xs text-stone-500 mt-0.5 max-w-sm">{property.floorPlanSummary}</p>
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <a
                    href="tel:+914448923400"
                    className="flex items-center text-stone-600 hover:text-stone-900 text-sm font-medium"
                  >
                    <PhoneCall className="w-4 h-4 mr-2 text-[#B4654A]" />
                    Direct Developer Desk: +91 (044) 4892 3400
                  </a>

                  <button
                    onClick={() => {
                      onClose();
                      onInquire(property.name);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#141518] hover:bg-[#B4654A] text-white text-sm font-semibold tracking-wide transition-colors shadow-md"
                  >
                    <span>Inquire About This Property</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
