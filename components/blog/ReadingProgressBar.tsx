"use client";

import { useEffect, useState } from "react";

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(ratio);
    };

    const handleScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Article reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[3.5px] bg-black/[0.04] dark:bg-white/[0.06]"
    >
      <div
        className="h-full bg-gradient-to-r from-[#5409DA] via-[#7E3AF2] to-[#D97706] transition-[width] duration-75 ease-out dark:from-[#C4B5FD] dark:to-[#FBBF24]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
