"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp, Instagram, Linkedin, Facebook, Youtube, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141518] text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Info & Tagline */}
          <div className="lg:col-span-4 space-y-5">
            <div className="w-40 h-9 relative">
              <Image
                src="/images/logo/logo-light.png"
                alt="Vedha"
                width={180}
                height={36}
                className="object-contain"
              />
            </div>
            <p className="text-stone-400 text-sm font-normal leading-relaxed max-w-sm">
              Vedha is a bespoke Chennai real estate development and architecture firm creating
              culturally rooted, environmentally responsive residences that honor South Indian
              heritage while pioneering modern tropical living.
            </p>

            <div className="pt-2 flex items-center space-x-2.5 text-stone-400">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#B4654A] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#B4654A] hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#B4654A] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#B4654A] hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Featured Properties Links */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-300">
              Featured Properties
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400 font-normal">
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  The Veranda House (ECR)
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  Adyar Park Residences (Adyar)
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  Palm Court Villa (Kotturpuram)
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  Meridian Workspaces (OMR)
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  Meadow Villa Plots (Kovalam)
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  Garden View Apartments (Anna Nagar)
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Architecture */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-300">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400 font-normal">
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Selected Projects
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Our Methodology
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Architectural Principles
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Client Stories
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Careers & Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-300">
              Chennai Head Office
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400 font-normal">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2.5 text-[#B4654A] shrink-0 mt-0.5" />
                <span>No. 42, Poes Garden, Chennai 600086, Tamil Nadu</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2.5 text-[#B4654A] shrink-0" />
                <a href="tel:+914448923400" className="hover:text-white transition-colors">
                  +91 (044) 4892 3400
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2.5 text-[#B4654A] shrink-0" />
                <a href="mailto:inquiry@vedhahomes.com" className="hover:text-white transition-colors">
                  inquiry@vedhahomes.com
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-[11px] text-stone-500 font-mono">
                TNRERA Registered Agent: TN/Agent/0149/2023
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-normal">
          <p>
            © {new Date().getFullYear()} Vedha Spaces & Developments Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex items-center space-x-6">
            <span className="hover:text-stone-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-stone-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-stone-300 cursor-pointer">RERA Disclosures</span>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#B4654A] text-white flex items-center justify-center transition-colors ml-4"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
