"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Heart,
  Maximize2,
  Bed,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { propertiesData } from "@/data/properties";
import { Property, PropertyCategory } from "@/types";
import { MotionReveal } from "./MotionReveal";
import { PropertyModal } from "./PropertyModal";

interface PropertyExplorerProps {
  onPropertySelect?: (propertyName: string) => void;
  initialFilter?: string;
}

export function PropertyExplorer({ onPropertySelect }: PropertyExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>("All");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [activeModalProperty, setActiveModalProperty] = useState<Property | null>(null);

  const categories: PropertyCategory[] = ["All", "Villas", "Apartments", "Commercial", "Plots"];

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProperties = useMemo(() => {
    if (selectedCategory === "All") return propertiesData;
    return propertiesData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleInquireFromModal = (propertyName: string) => {
    if (onPropertySelect) {
      onPropertySelect(propertyName);
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="properties" className="py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filters Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <MotionReveal delay={0}>
              <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">
                Explore Properties
              </p>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-semibold text-[#141518] tracking-tight leading-tight">
                Find your space in{" "}
                <span className="text-[#84533C]">
                  Chennai.
                </span>
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <p className="mt-2 text-stone-600 text-sm sm:text-base font-normal max-w-xl">
                Explore residences, luxury apartments, and land developments crafted for coastal living and heritage comfort.
              </p>
            </MotionReveal>
          </div>

          {/* Category Filter Pills positioned on the right */}
          <MotionReveal delay={0.2} className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#141518] text-white shadow-xs"
                      : "bg-white text-stone-700 hover:text-stone-900 border border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {category === "All" ? "All properties" : category}
                </button>
              );
            })}
          </MotionReveal>
        </div>

        {/* 3-Column Desktop Property Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProperties.map((property, idx) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: "easeOut" }}
                onClick={() => setActiveModalProperty(property)}
                className="group cursor-pointer rounded-3xl bg-white border border-stone-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Property Image Container */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-100">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-white/95 backdrop-blur-md text-[#141518] shadow-xs">
                        {property.categoryBadge}
                      </span>

                      <button
                        onClick={(e) => toggleFavorite(property.id, e)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 ${
                          favorites[property.id]
                            ? "bg-rose-500 text-white"
                            : "bg-black/30 text-white hover:bg-white hover:text-rose-500"
                        }`}
                        aria-label="Save to favorites"
                      >
                        <Heart
                          className={`w-4 h-4 ${favorites[property.id] ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>

                    {/* Location Badge on Image */}
                    <div className="absolute bottom-4 left-4 z-10 flex items-center text-xs text-white font-medium bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-[#E2BA88]" />
                      <span>{property.locality}, Chennai</span>
                    </div>
                  </div>

                  {/* Card Info Body */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-medium text-[#141518] group-hover:text-[#B4654A] transition-colors leading-snug">
                        {property.name}
                      </h3>
                      <span className="text-lg font-semibold text-[#84533C] whitespace-nowrap">
                        {property.price}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs sm:text-sm text-stone-500 font-normal line-clamp-2 leading-relaxed">
                      {property.tagline}
                    </p>

                    {/* Key Specs */}
                    <div className="mt-5 pt-4 border-t border-stone-100 grid grid-cols-3 gap-2 text-xs text-stone-600">
                      <div className="flex items-center">
                        <Maximize2 className="w-3.5 h-3.5 mr-1.5 text-stone-400" />
                        <span>{property.area}</span>
                      </div>
                      {property.bedrooms ? (
                        <div className="flex items-center">
                          <Bed className="w-3.5 h-3.5 mr-1.5 text-stone-400" />
                          <span>{property.bedrooms}</span>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Check className="w-3.5 h-3.5 mr-1.5 text-[#B4654A]" />
                          <span>Sanctioned</span>
                        </div>
                      )}
                      <div className="text-right">
                        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                          {property.possession}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-6 pb-6 pt-1">
                  <div className="w-full py-2.5 rounded-full border border-stone-200 group-hover:border-[#141518] group-hover:bg-[#141518] group-hover:text-white text-stone-700 text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5 shadow-2xs">
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Property Details Modal */}
      <PropertyModal
        property={activeModalProperty}
        isOpen={!!activeModalProperty}
        onClose={() => setActiveModalProperty(null)}
        onInquire={handleInquireFromModal}
      />
    </section>
  );
}
