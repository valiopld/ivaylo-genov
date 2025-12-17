"use client";

import { useState } from "react";
import LandingPage from "./components/LandingPage";
import GalleryPage from "./components/GalleryPage";
import NextPage from "./components/NextPage";
import GitHubPage from "./components/GitHubPage";
import BackButton from "./components/BackButton";
import SnowEffect from "./components/SnowEffect";
import ImagePreloader from "./components/ImagePreloader";

type Page = "landing" | "gallery" | "next" | "github";

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const goToPage = (page: Page) => {
    setCurrentPage(page);
  };

  const goBack = () => {
    if (currentPage === "gallery") {
      setCurrentPage("landing");
    } else if (currentPage === "next") {
      setCurrentPage("gallery");
    } else if (currentPage === "github") {
      setCurrentPage("next");
    }
  };

  return (
    <>
      {/* Image Preloader with Loading Spinner */}
      {!imagesLoaded && (
        <ImagePreloader onComplete={() => setImagesLoaded(true)} />
      )}

      {/* Main Content - Only shown after images are loaded */}
      {imagesLoaded && (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-100 via-blue-50 to-slate-200 font-sans dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
          {/* Snow Effect - Always visible across all pages */}
          <SnowEffect />

          {/* Back Arrow Button - Visible on all pages except landing */}
          {currentPage !== "landing" && currentPage !== "github" && <BackButton onClick={goBack} />}

          {/* Landing Page */}
          <div
            className={`transition-all duration-500 ease-out ${
              currentPage === "landing"
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
            }`}
          >
            <LandingPage onContinue={() => goToPage("gallery")} />
          </div>

          {/* Gallery Page */}
          <div
            className={`transition-all duration-500 ease-out ${
              currentPage === "gallery"
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-4 pointer-events-none"
            }`}
          >
            <GalleryPage onContinue={() => goToPage("next")} />
          </div>

          {/* Next Page */}
          <div
            className={`transition-all duration-500 ease-out ${
              currentPage === "next"
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-4 pointer-events-none"
            }`}
          >
            <NextPage isActive={currentPage === "next"} onEnd={() => goToPage("github")} />
          </div>

          {/* GitHub Page */}
          <div
            className={`transition-all duration-500 ease-out ${
              currentPage === "github"
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-4 pointer-events-none"
            }`}
          >
            <GitHubPage onNavigate={goToPage} />
          </div>
        </div>
      )}
    </>
  );
}
