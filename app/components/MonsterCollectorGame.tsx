"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";

type MonsterColor = "red" | "blue" | "gold" | "white" | "green";

interface Monster {
  id: number;
  src: string;
  color: MonsterColor;
  x: number; // Random X position (0-100%)
  y: number; // Random Y position (0-100%)
  rotation: number; // Random rotation (-30 to 30 degrees)
  size: number; // Random size (80-120%)
  zIndex: number; // Random z-index for layering
}

interface MonsterCollectorGameProps {
  onComplete?: () => void;
  isActive?: boolean;
  onEnd?: () => void;
}

const COLORS: MonsterColor[] = ["red", "blue", "gold", "white", "green"];

type Difficulty = "easy" | "medium" | "hard";

const DIFFICULTY_MONSTERS: Record<Difficulty, number> = {
  easy: 5,
  medium: 20,
  hard: 50,
};

const getColorName = (color: MonsterColor): string => {
  const names: Record<MonsterColor, string> = {
    red: "RED",
    blue: "BLUE",
    gold: "GOLD",
    white: "WHITE",
    green: "GREEN",
  };
  return names[color];
};

const getColorClass = (color: MonsterColor): string => {
  const classes: Record<MonsterColor, string> = {
    red: "text-red-600",
    blue: "text-blue-600",
    gold: "text-yellow-600",
    white: "text-slate-400",
    green: "text-green-600",
  };
  return classes[color];
};

export default function MonsterCollectorGame({ onComplete, isActive = true, onEnd }: MonsterCollectorGameProps) {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [targetColor, setTargetColor] = useState<MonsterColor>("red");
  const [collected, setCollected] = useState<Set<number>>(new Set());
  const [gameComplete, setGameComplete] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [allMonsters, setAllMonsters] = useState<Monster[]>([]);

  // Generate monsters with random positions - only on client
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!difficulty) return;

    const monstersPerColor = DIFFICULTY_MONSTERS[difficulty];
    const monsters: Monster[] = [];
    let id = 0;

    // Create monsters for each color
    COLORS.forEach((color) => {
      for (let i = 0; i < monstersPerColor; i++) {
        monsters.push({
          id: id++,
          src: `/monsters/monster_${color}.png`,
          color: color,
          x: Math.random() * 100,
          y: Math.random() * 100,
          rotation: (Math.random() - 0.5) * 60,
          size: 60 + Math.random() * 30,
          zIndex: Math.floor(Math.random() * 50),
        });
      }
    });

    // Randomize order
    const shuffled = monsters.sort(() => Math.random() - 0.5);
    setAllMonsters(shuffled);
    setCollected(new Set());
    setGameComplete(false);
    setShowImage(false);
    setSelectedImage(null);
    
    // Pick initial random color
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    setTargetColor(randomColor);
  }, [difficulty]);

  // Get target monsters count
  const targetMonsters = useMemo(() => {
    return allMonsters.filter((m) => m.color === targetColor);
  }, [allMonsters, targetColor]);

  const handleMonsterClick = (monster: Monster) => {
    if (!isActive || gameComplete) return;

    if (monster.color === targetColor && !collected.has(monster.id)) {
      // Correct click
      const newCollected = new Set(collected);
      newCollected.add(monster.id);
      setCollected(newCollected);

      // Check if all monsters are collected
      const remainingMonsters = allMonsters.filter((m) => !newCollected.has(m.id));
      
      if (remainingMonsters.length === 0) {
        // All monsters collected - game complete
        setGameComplete(true);
      } else {
        // Get remaining monsters of current color
        const remainingOfColor = allMonsters.filter(
          (m) => m.color === targetColor && !newCollected.has(m.id)
        );

        // If no more monsters of current color, pick a new random color
        if (remainingOfColor.length === 0) {
          const availableColors = COLORS.filter(
            (color) => allMonsters.some((m) => m.color === color && !newCollected.has(m.id))
          );
          if (availableColors.length > 0) {
            const randomColor = availableColors[Math.floor(Math.random() * availableColors.length)];
            setTargetColor(randomColor);
          }
        } else {
          // Change to a new random color after collecting
          const availableColors = COLORS.filter(
            (color) => allMonsters.some((m) => m.color === color && !newCollected.has(m.id))
          );
          if (availableColors.length > 0) {
            const randomColor = availableColors[Math.floor(Math.random() * availableColors.length)];
            setTargetColor(randomColor);
          }
        }
      }
    }
    // Wrong click - no effect, just ignore
  };

  const handleOpenImage = () => {
    // Select random image
    const images = ["/crazy/crazy1.png", "/crazy/crazy2.png", "/crazy/crazy3.png"];
    const randomImage = images[Math.floor(Math.random() * images.length)];
    setSelectedImage(randomImage);
    setShowImage(true);
  };

  const resetGame = () => {
    setCollected(new Set());
    setGameComplete(false);
    setShowImage(false);
    setSelectedImage(null);
    // Trigger regeneration by toggling difficulty
    if (difficulty) {
      const currentDiff = difficulty;
      setDifficulty(null);
      // Use setTimeout to ensure state update happens
      setTimeout(() => setDifficulty(currentDiff), 10);
    }
  };

  // Initialize with easy difficulty on mount
  useEffect(() => {
    if (!difficulty) {
      setDifficulty("easy");
    }
  }, []);

  // Don't render until mounted
  if (!mounted) {
    return (
      <div className="absolute inset-0 min-h-screen transition-all duration-500 ease-out z-10" style={{ pointerEvents: isActive ? 'auto' : 'none' }}>
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
          <div className="w-full max-w-6xl text-center">
            <div className="text-lg text-slate-600 dark:text-slate-400">Loading game...</div>
          </div>
        </div>
      </div>
    );
  }

  // Calculate remaining monsters - only after mounted and monsters are ready
  const remainingMonsters = allMonsters.length - collected.size;

  return (
    <div className="absolute inset-0 min-h-screen transition-all duration-500 ease-out z-10" style={{ pointerEvents: isActive ? 'auto' : 'none' }}>
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-6xl">
          {/* Game Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              Collect All Monsters!
            </h2>
            {/* Show next monster to collect - Single line layout */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-4 min-h-[48px]">
              {!gameComplete && !showImage && targetMonsters.length > 0 ? (
                <>
                  <div className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    Find and click this monster:
                  </div>
                  <div className="relative w-12 h-12">
                    <Image
                      src={`/monsters/monster_${targetColor}.png`}
                      alt={`${targetColor} monster to collect`}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                  <div className="text-sm sm:text-base text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    Picked Monsters: {collected.size}
                  </div>
                </>
              ) : (
                <div className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300">
                  {gameComplete ? "🎉 All monsters collected! 🎉" : ""}
                </div>
              )}
            </div>
            
            {/* Difficulty Selector - Under Picked Monsters */}
            <div className="text-center mb-4">
              <div className="flex flex-row gap-1.5 sm:gap-3 justify-center items-center flex-wrap">
                <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">Difficulty:</span>
                {(["easy", "medium", "hard"] as Difficulty[]).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`group relative cursor-pointer rounded-full border-2 px-4 py-1.5 sm:px-6 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-300 ease-out hover:scale-105 active:scale-95 capitalize ${
                      difficulty === diff
                        ? "border-black/40 bg-black/10 dark:border-white/40 dark:bg-white/10 text-black dark:text-white"
                        : "border-black/20 bg-black/5 dark:border-white/20 dark:bg-white/5 text-black dark:text-zinc-50 hover:border-black/40 hover:bg-black/10 dark:hover:border-white/40 dark:hover:bg-white/10"
                    }`}
                  >
                    <span className="relative z-10">{diff}</span>
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Monsters Pile - Stacked on top of each other */}
          <div className="relative w-full sm:w-3/4 md:w-1/2 mx-auto h-[50vh] sm:h-[60vh] min-h-[300px] sm:min-h-[400px] max-h-[600px] mb-6 overflow-hidden rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-sm">
            {/* Completion Message + Button - Replaces counter */}
            {gameComplete && !showImage && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4" style={{ zIndex: 50 }}>
                <div className="text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4 drop-shadow-lg">
                    You drank too many monsters!
                  </h2>
                  <h4 className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-4">Here is how you look like now</h4>
                  <button
                    onClick={handleOpenImage}
                    className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-8 py-3 text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
                    style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                  >
                    <span className="relative z-10">Open Image</span>
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
                  </button>
                </div>
              </div>
            )}

            {/* Image Display + Reset Button - Replaces counter */}
            {showImage && selectedImage && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ zIndex: 50 }}>
                <div className="relative w-full h-full max-w-[90%] max-h-[80%] mb-4 rounded-2xl overflow-hidden shadow-2xl bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={selectedImage}
                    alt="Crazy image"
                    fill
                    sizes="(max-width: 768px) 90vw, (max-width: 1200px) 80vw, 1024px"
                    className="object-contain transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={resetGame}
                    className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-8 py-3 text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
                    style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                  >
                    <span className="relative z-10">Reset Game</span>
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
                  </button>
                  {onEnd && (
                    <button
                      onClick={onEnd}
                      className="group relative cursor-pointer rounded-full border-2 border-black/20 bg-black/5 px-8 py-3 text-base font-medium text-black transition-all duration-300 ease-out hover:scale-105 hover:border-black/40 hover:bg-black/10 active:scale-95 dark:border-white/20 dark:bg-white/5 dark:text-zinc-50 dark:hover:border-white/40 dark:hover:bg-white/10"
                      style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                    >
                      <span className="relative z-10">End</span>
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Remaining Monsters Counter - Transparent background, user-select: none */}
            {remainingMonsters > 0 && !gameComplete && !showImage && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: -1 }}>
                <div className="rounded-full px-4 sm:px-6 py-2 sm:py-3">
                  <span 
                    className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 drop-shadow-lg"
                    style={{ 
                      userSelect: 'none',
                      WebkitUserSelect: 'none',
                      MozUserSelect: 'none',
                      msUserSelect: 'none',
                      textShadow: '0 2px 4px rgba(0,0,0,0.3), 0 0 8px rgba(255,255,255,0.5)'
                    }}
                  >
                    {remainingMonsters} more to go
                  </span>
                </div>
              </div>
            )}

            {!gameComplete && !showImage && difficulty && allMonsters
              .filter((monster) => !collected.has(monster.id))
              .map((monster) => {
                const isTarget = monster.color === targetColor;

                return (
                  <button
                    key={monster.id}
                    onClick={() => handleMonsterClick(monster)}
                    disabled={gameComplete}
                    style={{
                      position: "absolute",
                      left: `${monster.x}%`,
                      top: `${monster.y}%`,
                      transform: `translate(-50%, -50%) rotate(${monster.rotation}deg) scale(${monster.size / 100})`,
                      width: "64px",
                      height: "64px",
                      zIndex: monster.zIndex,
                      userSelect: "none",
                      WebkitUserSelect: "none",
                      MozUserSelect: "none",
                      msUserSelect: "none",
                      pointerEvents: isActive && isTarget && !gameComplete ? "auto" : "none",
                    }}
                    className={`
                      transition-all duration-200
                      opacity-100
                      w-16 h-16 sm:w-20 sm:h-20
                      ${isTarget && !gameComplete ? "hover:scale-110 hover:z-[200] cursor-pointer" : "cursor-default"}
                      disabled:cursor-default
                      select-none
                    `}
                  >
                    <Image
                      src={monster.src}
                      alt={`${monster.color} monster`}
                      fill
                      sizes="(max-width: 640px) 64px, 80px"
                      className="object-contain"
                      loading="lazy"
                    />
                  </button>
                );
              })}
          </div>

        </div>
      </div>
    </div>
  );
}

