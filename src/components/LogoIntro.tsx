"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface LogoIntroProps {
  onComplete?: () => void;
}

export function LogoIntro({ onComplete }: LogoIntroProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("vedha_intro_seen");
    if (hasSeen === "true") {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    // Sequence:
    // 0.0s - 0.5s: Fade in and subtle scale
    // 0.5s - 1.4s: Brief hold
    // 1.4s - 1.9s: Smooth transition into homepage
    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("vedha_intro_seen", "true");
      onComplete?.();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsVisible(false);
    sessionStorage.setItem("vedha_intro_seen", "true");
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101114] text-white px-6 select-none"
        >
          {/* Animated Centered Brand Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{
              opacity: [0, 1, 1],
              scale: [0.94, 1, 1.02],
            }}
            transition={{
              duration: 1.5,
              times: [0, 0.4, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-56 sm:w-72 h-20 flex items-center justify-center"
          >
            <Image
              src="/images/logo/logo-light.png"
              alt="Vedha"
              width={340}
              height={50}
              priority
              className="object-contain w-full h-auto drop-shadow-2xl"
            />
          </motion.div>

          {/* Quick Skip button */}
          <button
            onClick={handleSkip}
            className="absolute bottom-8 text-[11px] text-stone-500 hover:text-white transition-colors tracking-widest uppercase py-1.5 px-3 rounded-full border border-white/10"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
