
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Search,
  MapPin,
  Home,
  IndianRupee,
  ArrowRight,
} from "lucide-react";
import { heroSlides } from "@/data/heroSlides";

interface HeroCarouselProps {
  onSearchSubmit?: (filters: {
    location: string;
    type: string;
    budget: string;
  }) => void;
}

const ZOOM_MS = 6500;
const FADE_MS = 850;

export function HeroCarousel({ onSearchSubmit }: HeroCarouselProps) {
  const [{ current, previous }, setFrame] = useState<{ current: number; previous: number | null }>({
    current: 0, previous: null,
  });
  const [loaded, setLoaded] = useState<Record<number, "ready" | "failed">>({});
  const [zoomEnded, setZoomEnded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [editingSearch, setEditingSearch] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const reducedMotion = useReducedMotion();
  const playing = !paused && !editingSearch && !pageHidden && !reducedMotion;
  const slideIndex = current;
  const slide = heroSlides[current];
  const count = heroSlides.length;

  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedBudget, setSelectedBudget] = useState("Any Budget");

  useEffect(() => {
    const update = () => setPageHidden(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (previous === null) return;
    const id = window.setTimeout(() => {
      setFrame(frame => ({ current: frame.current, previous: null }));
    }, reducedMotion ? 0 : FADE_MS);
    return () => window.clearTimeout(id);
  }, [current, previous, reducedMotion]);

  function neighbour(direction: number) {
    for (let distance = 1; distance < count; distance++) {
      const index = (current + direction * distance + count) % count;
      if (loaded[index] !== "failed") return index;
    }
    return current;
  }

  const next = neighbour(1);
  const back = neighbour(-1);
  const switchTo = useCallback((index: number) => {
    setZoomEnded(false);
    setFrame(frame => frame.current === index ? frame : { current: index, previous: frame.current });
  }, []);

  useEffect(() => {
    if (previous !== null || next === current || loaded[next] !== "ready") return;
    if (loaded[current] === "failed" || (playing && zoomEnded)) switchTo(next);
  }, [current, previous, next, loaded, playing, zoomEnded, switchTo]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSearchSubmit?.({
      location: selectedLocation,
      type: selectedType,
      budget: selectedBudget,
    });

    document.getElementById("properties")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  if (!slide) return null;

  return (
    <section
      id="home"
      className="relative isolate flex w-full flex-col bg-[#FAF8F5] md:min-h-[calc(100svh-5rem)]"
    >
      {/* Hero background images */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {heroSlides.map((item, index) => {
          const active = index === current;
          const outgoing = index === previous;
          return (
            <div
              key={index}
              data-photo-state={active ? "active" : outgoing ? "outgoing" : "hidden"}
              className="vedha-hero-photo absolute inset-0"
              style={{
                visibility: active || outgoing ? "visible" : "hidden",
                zIndex: active ? 2 : outgoing ? 1 : 0,
                animation: active && previous !== null && !reducedMotion
                  ? `vedha-photo-crossfade ${FADE_MS}ms ease-in-out both`
                  : undefined,
              }}
            >
              <div
                className="vedha-hero-zoom absolute inset-0"
                style={{
                  animation: (active || outgoing) && loaded[index] === "ready" && !reducedMotion
                    ? `vedha-photo-pullback ${ZOOM_MS}ms cubic-bezier(.25,.46,.45,.94) both`
                    : undefined,
                  animationPlayState: active && playing ? "running" : "paused",
                }}
                onAnimationEnd={event => {
                  if (event.target === event.currentTarget && active && event.animationName === "vedha-photo-pullback") {
                    setZoomEnded(true);
                  }
                }}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  loading={index === 0 ? undefined : "eager"}
                  className="object-cover object-center"
                  onLoad={() => setLoaded(state => ({ ...state, [index]: "ready" }))}
                  onError={() => setLoaded(state => ({ ...state, [index]: "failed" }))}
                />
              </div>
            </div>
          );
        })}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-white/95 via-white/70 to-transparent sm:w-3/4 md:w-3/5" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-white/80 via-transparent to-black/10 sm:hidden" />
      </div>

      <style>{`
        .vedha-hero-zoom { transform: scale(1.12); }
        @keyframes vedha-photo-pullback { from { transform: scale(1.12); } to { transform: scale(1); } }
        @keyframes vedha-photo-crossfade { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) {
          .vedha-hero-photo, .vedha-hero-zoom { animation: none !important; transform: none; }
        }
      `}</style>

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-5 pt-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`tag-${slideIndex}`}
              initial={reducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: reducedMotion ? 0 : 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-stone-200 text-stone-700 text-xs font-medium tracking-wide mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#B4654A]" />
              <span>Rooted in Chennai</span>
              <span className="text-stone-300">•</span>
              <span className="text-stone-500 text-[11px] font-normal">
                {slide.accentLocation}
              </span>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${slideIndex}`}
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#141518] tracking-tight leading-[1.08]">
                <span>{slide.titleLine1}</span>
                <br />
                <span className="text-[#84533C]">
                  {slide.titleLine2}
                </span>
              </h1>
            </motion.div>
          </AnimatePresence>

          <p className="mt-6 text-base sm:text-lg text-stone-700 leading-relaxed max-w-xl">
            Thoughtfully designed homes and spaces built for modern living,
            rooted in South Indian architectural heritage.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-medium bg-[#141518] text-white hover:bg-[#B4654A] shadow-md transition-all duration-300 active:scale-95 group"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#process"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-medium bg-white/90 hover:bg-white text-stone-800 border border-stone-300 shadow-sm transition-all duration-300 group"
            >
              <span className="w-5 h-5 rounded-full bg-stone-100 flex items-center justify-center mr-2 text-stone-700 group-hover:scale-110 transition-transform">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              <span>Our Philosophy</span>
            </a>
          </div>
        </div>

        {/* Carousel navigation */}
        <div className="mt-5 flex shrink-0 items-center gap-3 self-end">
          <div className="flex items-center space-x-1.5 text-stone-700 font-mono text-xs tracking-widest bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-stone-200 shadow-sm">
            <span className="font-semibold text-stone-900">
              {String(slideIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-stone-300">/</span>
            <span className="text-stone-500">{String(count).padStart(2, "0")}</span>
          </div>

          <div className="flex items-center space-x-2">
            {count > 1 && !reducedMotion && (
              <button
                type="button"
                aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                onClick={() => setPaused(value => !value)}
                className="w-10 h-10 rounded-full bg-white/90 text-stone-800 border border-stone-200 flex items-center justify-center shadow-sm"
              >
                {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => switchTo(back)}
              disabled={previous !== null || back === current || loaded[back] !== "ready"}
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#141518] hover:text-white text-stone-800 backdrop-blur-md border border-stone-200 flex items-center justify-center transition-all duration-200 disabled:opacity-40 shadow-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => switchTo(next)}
              disabled={previous !== null || next === current || loaded[next] !== "ready"}
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#141518] hover:text-white text-stone-800 backdrop-blur-md border border-stone-200 flex items-center justify-center transition-all duration-200 disabled:opacity-40 shadow-sm"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Property search filter bar */}
      <div className="relative z-20 w-full shrink-0 px-4 pb-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <form
            onSubmit={handleSearch}
            onFocusCapture={() => setEditingSearch(true)}
            onBlurCapture={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setEditingSearch(false);
            }}
            className="grid grid-cols-1 items-center gap-2 rounded-2xl border border-stone-200/90 bg-white p-2.5 shadow-xl sm:grid-cols-2 sm:gap-3 sm:p-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:rounded-full"
          >
            <div className="flex w-full min-w-0 items-center px-4 py-2 hover:bg-stone-50 rounded-full transition-colors border-b sm:border-b-0 sm:border-r border-stone-200">
              <MapPin className="w-4 h-4 text-[#B4654A] mr-2.5 shrink-0" />
              <div className="min-w-0 flex-1 text-left">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-500">
                  Location
                </p>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
                >
                  <option value="All Locations">All Chennai Locations</option>
                  <option value="ECR">East Coast Road (ECR)</option>
                  <option value="Adyar">Adyar</option>
                  <option value="Kotturpuram">Kotturpuram</option>
                  <option value="Anna Nagar">Anna Nagar</option>
                  <option value="OMR">OMR Corridor</option>
                </select>
              </div>
            </div>

            <div className="flex w-full min-w-0 items-center px-4 py-2 hover:bg-stone-50 rounded-full transition-colors border-b sm:border-b-0 sm:border-r border-stone-200">
              <Home className="w-4 h-4 text-[#B4654A] mr-2.5 shrink-0" />
              <div className="min-w-0 flex-1 text-left">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-500">
                  Property Type
                </p>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
                >
                  <option value="All Types">All Property Types</option>
                  <option value="Villas">Luxury Villas</option>
                  <option value="Apartments">Apartments</option>
                  <option value="Commercial">Commercial Spaces</option>
                  <option value="Plots">Villa Plots</option>
                </select>
              </div>
            </div>

            <div className="flex w-full min-w-0 items-center px-4 py-2 hover:bg-stone-50 rounded-full transition-colors">
              <IndianRupee className="w-4 h-4 text-[#B4654A] mr-2.5 shrink-0" />
              <div className="min-w-0 flex-1 text-left">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-500">
                  Price Range
                </p>
                <select
                  value={selectedBudget}
                  onChange={(e) => setSelectedBudget(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
                >
                  <option value="Any Budget">Any Budget</option>
                  <option value="1-3">₹1 Cr - ₹3 Cr</option>
                  <option value="3-6">₹3 Cr - ₹6 Cr</option>
                  <option value="6+">₹6 Cr & Above</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#141518] hover:bg-[#B4654A] text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-sm hover:shadow-md shrink-0"
            >
              <Search className="w-4 h-4 mr-2" />
              <span>Explore Spaces</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
