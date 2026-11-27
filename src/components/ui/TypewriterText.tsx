"use client";

import React, { useEffect, useRef, useState } from "react";

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  reducedMotion?: boolean;
  showCursor?: boolean;
  onComplete?: () => void;
  className?: string;
}

/**
 * Arabic-safe progressive reveal.
 * Slices the intact Arabic string rather than wrapping individual letters in spans,
 * preserving 100% authentic Arabic cursive letter joining and ligatures.
 * Keeps onComplete in a ref so parent re-renders never restart finished lines.
 */
export function TypewriterText({
  text,
  speedMs = 28,
  startDelayMs = 0,
  reducedMotion = false,
  showCursor = true,
  onComplete,
  className = "",
}: TypewriterTextProps) {
  const [visibleLength, setVisibleLength] = useState(
    reducedMotion ? text.length : 0
  );
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (reducedMotion) {
      setVisibleLength(text.length);
      onCompleteRef.current?.();
      return;
    }

    setVisibleLength(0);
    let intervalId: number | null = null;
    const timeoutId = window.setTimeout(() => {
      let current = 0;
      intervalId = window.setInterval(() => {
        current += 1;
        setVisibleLength(current);
        if (current >= text.length) {
          if (intervalId !== null) window.clearInterval(intervalId);
          onCompleteRef.current?.();
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs, reducedMotion]);

  const isTyping = !reducedMotion && visibleLength < text.length;

  return (
    <span className={className}>
      {text.slice(0, visibleLength)}
      {isTyping && showCursor && (
        <span
          aria-hidden="true"
          className="ms-1 inline-block h-[1em] w-[1.5px] translate-y-[0.12em] bg-[#dfc18a]/80"
        />
      )}
    </span>
  );
}
