"use client";

import { useState, useEffect } from "react";

interface ImagePreloaderProps {
  onComplete: () => void;
}

export default function ImagePreloader({ onComplete }: ImagePreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // All images that need to be preloaded
    const imagePaths = [
      // Gallery images
      "/images/image1.png",
      "/images/image2.png",
      "/images/image3.png",
      "/images/image4.png",
      "/images/image5.png",
      "/images/image6.png",
      // Landing page
      "/images/santa.png",
      // Monster images
      "/monsters/monster_red.png",
      "/monsters/monster_blue.png",
      "/monsters/monster_gold.png",
      "/monsters/monster_white.png",
      "/monsters/monster_green.png",
      // Crazy images
      "/crazy/crazy1.png",
      "/crazy/crazy2.png",
      "/crazy/crazy3.png",
    ];

    let loadedCount = 0;
    const totalImages = imagePaths.length;

    const loadImage = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          const newProgress = Math.round((loadedCount / totalImages) * 100);
          setProgress(newProgress);
          resolve();
        };
        img.onerror = () => {
          // Even if an image fails, count it as loaded to continue
          loadedCount++;
          const newProgress = Math.round((loadedCount / totalImages) * 100);
          setProgress(newProgress);
          resolve();
        };
        img.src = src;
      });
    };

    const preloadAllImages = async () => {
      try {
        await Promise.all(imagePaths.map(loadImage));
        // Small delay to ensure all images are fully cached
        setTimeout(() => {
          setLoading(false);
          onComplete();
        }, 300);
      } catch (error) {
        console.error("Error preloading images:", error);
        setLoading(false);
        onComplete();
      }
    };

    preloadAllImages();
  }, [onComplete]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-slate-100 via-blue-50 to-slate-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="flex flex-col items-center gap-6">
        {/* Spinner */}
        <div className="relative">
          <div className="w-20 h-20 border-4 border-slate-300 dark:border-slate-600 border-t-slate-800 dark:border-t-slate-200 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-transparent border-t-blue-500 rounded-full animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
          </div>
        </div>
        
        {/* Progress text */}
        <div className="text-center">
          <p className="text-lg sm:text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">
            Loading ...
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {progress}%
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-64 sm:w-80 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
