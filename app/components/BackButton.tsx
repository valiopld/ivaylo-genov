"use client";

interface BackButtonProps {
  onClick: () => void;
}

export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 left-4 sm:top-6 sm:left-6 z-50 cursor-pointer p-2.5 sm:p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-black/10 dark:border-white/10 transition-all duration-300 hover:scale-110 hover:bg-white dark:hover:bg-slate-700 active:scale-95 shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
      aria-label="Go back"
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
  );
}

