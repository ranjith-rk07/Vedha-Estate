
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation links mapped to actual website sections
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#process" },
    { name: "Projects", href: "#projects" },
    { name: "Properties", href: "#properties" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-stone-200/70 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Company Logo */}
          <a href="#home" className="relative flex items-center">
            <div className="w-32 sm:w-40 h-8 sm:h-9 relative flex items-center">
              <Image
                src="/images/logo/logo-dark.png"
                alt="Vedha"
                width={180}
                height={36}
                priority
                className="object-contain w-full h-auto"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-stone-700 hover:text-[#141518] transition-colors duration-200 tracking-normal hover:underline underline-offset-8 decoration-[#B4654A] decoration-2"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-200 bg-[#141518] text-white hover:bg-[#B4654A] shadow-sm active:scale-95"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-stone-800 hover:bg-stone-100 transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
            onClick={closeMobileMenu}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#FAF8F5] border-l border-stone-200 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                {/* Mobile Logo and Close */}
                <div className="flex items-center justify-between pb-6 border-b border-stone-200">
                  <div className="w-32 h-8 relative">
                    <Image
                      src="/images/logo/logo-dark.png"
                      alt="Vedha"
                      width={160}
                      height={32}
                      className="object-contain"
                    />
                  </div>

                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-full text-stone-500 hover:text-stone-900"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="mt-8 flex flex-col space-y-5">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="text-lg font-medium text-stone-800 hover:text-[#B4654A] transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Mobile CTA */}
              <div className="pt-6 border-t border-stone-200">
                <a
                  href="#contact"
                  onClick={closeMobileMenu}
                  className="w-full flex items-center justify-center py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#141518] text-white hover:bg-[#B4654A] transition-colors shadow-sm"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
