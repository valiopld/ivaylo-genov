"use client";

interface GitHubPageProps {
  onNavigate?: (page: "landing" | "gallery" | "next") => void;
}

export default function GitHubPage({ onNavigate }: GitHubPageProps) {
  return (
    <div className="absolute inset-0 min-h-screen transition-all duration-500 ease-out z-10">
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-6xl text-center">
          {/* Navigation Links */}
          {onNavigate && (
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-12">
              <button
                onClick={() => onNavigate("landing")}
                className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-5 py-2 sm:px-6 sm:py-2 md:px-8 md:py-4 text-sm sm:text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
              >
                <span className="relative z-10">Home</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
              </button>
              <button
                onClick={() => onNavigate("gallery")}
                className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-5 py-2 sm:px-6 sm:py-2 md:px-8 md:py-4 text-sm sm:text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
              >
                <span className="relative z-10">Gallery</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
              </button>
              <button
                onClick={() => onNavigate("next")}
                className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-5 py-2 sm:px-6 sm:py-2 md:px-8 md:py-4 text-sm sm:text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
              >
                <span className="relative z-10">Game</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
              </button>
            </div>
          )}

          <h1 
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-slate-800 dark:text-slate-100 mb-12 sm:mb-16"
            style={{
              fontFamily: "var(--font-playfair), serif",
              fontWeight: 500,
              letterSpacing: "0.05em",
            }}
          >
            Merry Xmas
          </h1>

          <a
            href="https://github.com/valiopld/ivaylo-genov"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-block cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-5 py-2 sm:px-6 sm:py-2 md:px-8 md:py-4 text-base sm:text-lg font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10 mb-8"
          >
            <span className="relative z-10">View on GitHub</span>
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
          </a>
          
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            by Valentin Peshev
          </p>
        </div>
      </div>
    </div>
  );
}

