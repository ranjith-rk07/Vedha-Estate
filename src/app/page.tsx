"use client";

import React, { useState } from "react";
import { LogoIntro } from "@/components/LogoIntro";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SelectedProjects } from "@/components/SelectedProjects";
import { PropertyExplorer } from "@/components/PropertyExplorer";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { PromotionalBanner } from "@/components/PromotionalBanner";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedPropertyForContact, setSelectedPropertyForContact] = useState<string>("");

  const handlePropertySelect = (propertyName: string) => {
    setSelectedPropertyForContact(propertyName);
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#141518] selection:bg-[#B4654A] selection:text-white relative">
      {/* 00. Cinematic Logo Intro (Sequence 1.5 - 2.5s) */}
      <LogoIntro />

      {/* Transparent Sticky Navbar */}
      <Navbar />

      {/* 01. Hero Section with Right-to-Left 3-Slide Carousel */}
      <HeroCarousel />

      {/* 02. Selected Projects Horizontal Showcase */}
      <SelectedProjects />

      {/* 03. Find Your Space in Chennai (Filtering & Detail Modal) */}
      <PropertyExplorer onPropertySelect={handlePropertySelect} />

      {/* 04. From Plan to Handover (Two-Column & Interactive Accordion) */}
      <ServicesAccordion />

      {/* 05. Promotional Banner ("Grounded in Chennai.") */}
      <PromotionalBanner />

      {/* 06. Why Choose Us ("What you can expect.") */}
      <WhyChooseUs />

      {/* 07. Client Testimonials */}
      <Testimonials />

      {/* 08. Contact and Inquiry ("Let's talk about your plans.") */}
      <ContactForm selectedProperty={selectedPropertyForContact} />

      {/* 09. Footer */}
      <Footer />
    </main>
  );
}
