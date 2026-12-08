"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.4 });

  const trailX = useSpring(cursorX, { stiffness: 150, damping: 24, mass: 0.8 });
  const trailY = useSpring(cursorY, { stiffness: 150, damping: 24, mass: 0.8 });

  useEffect(() => {
    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    if (isTouchDevice) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      const interactive =
        target instanceof Element &&
        Boolean(
          target.closest(
            "a, button, input, select, textarea, [role='button'], .cursor-hover"
          )
        );
      setHovered(interactive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block overflow-hidden">
      <motion.div
        style={{
          translateX: trailX,
          translateY: trailY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          scale: hovered ? 1.85 : 1,
          opacity: hovered ? 0.55 : 0.35,
        }}
        transition={{ duration: 0.2 }}
        className="w-10 h-10 rounded-full bg-emerald-500/30 blur-[2px] border border-emerald-400/50 shadow-[0_0_24px_rgba(16,185,129,0.45)]"
      />
      <motion.div
        style={{
          translateX: smoothX,
          translateY: smoothY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          scale: hovered ? 0.65 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)]"
      />
    </div>
  );
}