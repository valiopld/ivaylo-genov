"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface GalleryPageProps {
  onContinue: () => void;
}

export default function GalleryPage({ onContinue }: GalleryPageProps) {
  const images = [
    "/images/image2.png",
    "/images/image1.png",
    "/images/image3.png",
    "/images/image4.png",
    "/images/image5.png",
    "/images/image6.png",
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Preload adjacent images for smoother transitions
  useEffect(() => {
    const preloadImages = () => {
      const nextIndex = (currentImageIndex + 1) % images.length;
      const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
      
      const nextImg = new window.Image();
      nextImg.src = images[nextIndex];
      
      const prevImg = new window.Image();
      prevImg.src = images[prevIndex];
    };
    
    preloadImages();
  }, [currentImageIndex, images]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageSelect = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50; // Minimum distance for a swipe

    if (Math.abs(distance) > minSwipeDistance) {
      if (distance > 0) {
        // Swipe left - next image
        nextImage();
      } else {
        // Swipe right - previous image
        prevImage();
      }
    }

    // Reset touch positions
    touchStartX.current = null;
    touchEndX.current = null;
  };
  return (
    <div className="absolute inset-0 min-h-screen transition-all duration-500 ease-out z-10">
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-3xl">
          {/* Gallery Carousel */}
          <div className="relative">
            {/* Main Image Container */}
            <div 
              className="relative aspect-[4/3] w-full max-h-[50vh] sm:max-h-[60vh] overflow-hidden rounded-2xl shadow-2xl bg-slate-100 dark:bg-slate-800"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                src={images[currentImageIndex]}
                alt={`Gallery image ${currentImageIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 768px"
                className="object-contain transition-opacity duration-300"
                priority={currentImageIndex === 0}
              />
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 cursor-pointer p-2.5 sm:p-3 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-black/10 dark:border-white/10 transition-all duration-300 hover:scale-110 hover:bg-white dark:hover:bg-slate-700 active:scale-95 shadow-lg z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Previous image"
                >
                  <svg
                    className="w-7 h-7 sm:w-6 sm:h-6 text-black dark:text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 cursor-pointer p-2.5 sm:p-3 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-black/10 dark:border-white/10 transition-all duration-300 hover:scale-110 hover:bg-white dark:hover:bg-slate-700 active:scale-95 shadow-lg z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Next image"
                >
                  <svg
                    className="w-7 h-7 sm:w-6 sm:h-6 text-black dark:text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </>
            )}

            {/* Image Indicators */}
            {images.length > 1 && (
              <div className="flex justify-center gap-1.5 sm:gap-2 mt-4">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(index)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      index === currentImageIndex
                        ? "w-8 bg-slate-800 dark:bg-white"
                        : "w-2 bg-slate-400 dark:bg-slate-600"
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Continue Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={onContinue}
              className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-6 py-2.5 sm:px-8 sm:py-3 text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
            >
              <span className="relative z-10">Continue</span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

