"use client";

import { useState, useEffect } from "react";

interface Snowflake {
  id: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
  size: number;
}

export default function SnowEffect() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Generate snowflakes only on client side after mount
    setSnowflakes(
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 0.1,
        drift: -50 + Math.random() * 100,
        size: 0.5 + Math.random() * 1.5,
      }))
    );
  }, []);

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            "--snow-duration": `${flake.duration}s`,
            "--snow-delay": `${flake.delay}s`,
            "--snow-drift": `${flake.drift}px`,
            fontSize: `${flake.size}em`,
          } as React.CSSProperties}
        >
          ❄
        </div>
      ))}
    </div>
  );
}

