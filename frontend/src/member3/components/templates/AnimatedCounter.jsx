import React, { useEffect, useRef, useState } from 'react';
import { formatStatNumber } from '../../utils/websiteHelpers';

/**
 * AnimatedCounter animates numeric values only when `animate` is true (Premium tier)
 * and respects prefers-reduced-motion. Preserves valid zero values.
 */
export default function AnimatedCounter({ value, suffix = '', animate = false }) {
  const numericTarget = Number(value);
  const isValid = Number.isFinite(numericTarget) && numericTarget >= 0;

  const [displayValue, setDisplayValue] = useState(isValid ? numericTarget : 0);
  const containerRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isValid) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!animate || prefersReduced || numericTarget === 0) {
      setDisplayValue(numericTarget);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(numericTarget);
      return;
    }

    let rafId = null;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 900;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(numericTarget * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(numericTarget);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [animate, isValid, numericTarget]);

  if (!isValid) return null;

  return (
    <span ref={containerRef}>
      {formatStatNumber(displayValue)}
      {suffix}
    </span>
  );
}
