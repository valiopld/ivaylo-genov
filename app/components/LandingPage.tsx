"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface LandingPageProps {
  onContinue: () => void;
}

export default function LandingPage({ onContinue }: LandingPageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <div className="absolute inset-0 flex min-h-screen flex-col items-center justify-center transition-all duration-500 ease-out z-10">
      <div className="flex flex-col items-center gap-8 px-4">
        {/* Merry Christmas Text */}
        <div
          className={`flex flex-col items-center transition-all duration-700 ease-out ${
            mounted
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4"
          }`}
          style={{
            transitionDelay: "0ms",
          }}
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-wide text-slate-800 dark:text-slate-100"
            style={{
              fontFamily: "var(--font-playfair), serif",
              fontWeight: 500,
              letterSpacing: "0.05em",
            }}
          >
            Merry Christmas
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mt-2">
            Ivaylo Genov
          </p>
        </div>

        {/* Circular Santa Image */}
        <div
          className={`relative transition-all duration-700 ease-out ${
            mounted
              ? "opacity-100 scale-100"
              : "opacity-0 scale-80"
          }`}
          style={{
            transitionDelay: "200ms",
          }}
        >
          {/* Soft neon backlight effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-full bg-gradient-to-r from-rose-400/15 via-amber-300/12 to-rose-400/15 blur-2xl dark:from-rose-500/20 dark:via-amber-400/15 dark:to-rose-500/20" />
          </div>
          
          {/* Image with soft neon border */}
          <div className="relative h-48 w-48 sm:h-64 sm:w-64 md:h-80 md:w-80 overflow-hidden rounded-full transition-transform duration-300 hover:scale-105">
            {/* Soft neon glow ring */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-rose-400/30 via-amber-300/25 to-rose-400/30 blur-lg dark:from-rose-500/40 dark:via-amber-400/35 dark:to-rose-500/40" />
            {/* Inner image container */}
            <div className="relative h-full w-full rounded-full ring-2 ring-white/60 shadow-xl dark:ring-slate-700/60">
              <Image
                src="/images/santa.png"
                alt="Santa"
                fill
                sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, 320px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Click to Continue Button */}
        <button
          onClick={onContinue}
          className={`group relative mt-4 cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-6 py-2.5 sm:px-8 sm:py-3 text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10 ${
            mounted
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
          style={{
            transitionDelay: "400ms",
          }}
        >
          <span className="relative z-10">Click to continue</span>
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
        </button>
      </div>
    </div>
  );
}

