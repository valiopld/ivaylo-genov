"use client";

import dynamic from "next/dynamic";

// Dynamically import MonsterCollectorGame with SSR disabled to prevent hydration mismatch
const MonsterCollectorGame = dynamic(() => import("./MonsterCollectorGame"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 min-h-screen transition-all duration-500 ease-out z-10">
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-6xl text-center">
          <div className="text-lg text-slate-600 dark:text-slate-400">Loading game...</div>
        </div>
      </div>
    </div>
  ),
});

interface NextPageProps {
  isActive: boolean;
  onEnd?: () => void;
}

export default function NextPage({ isActive, onEnd }: NextPageProps) {
  const handleGameComplete = () => {
    // Game completed - can add navigation or other logic here
    console.log("Game completed!");
  };

  return <MonsterCollectorGame onComplete={handleGameComplete} isActive={isActive} onEnd={onEnd} />;
}

