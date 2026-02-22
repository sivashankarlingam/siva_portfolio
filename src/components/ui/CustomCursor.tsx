"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);

  // MotionValues for high-performance position tracking without re-renders
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for the 'trailing' effect
  // Secondary Ring (closer trail)
  const ringX = useSpring(mouseX, { stiffness: 200, damping: 25, mass: 0.2 });
  const ringY = useSpring(mouseY, { stiffness: 200, damping: 25, mass: 0.2 });

  // Outer Aura (slower, more fluid trail)
  const auraX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 0.5 });
  const auraY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 0.5 });

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Fluid Trailing Aura - Pure aesthetic glow */}
      <motion.div
        className="fixed top-0 left-0 w-24 h-24 rounded-full bg-neon-2/10 blur-[40px] pointer-events-none z-[9997]"
        style={{
          x: auraX,
          y: auraY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 2.5 : 1,
          opacity: isHovering ? 0.3 : 0.2,
        }}
      />

      {/* Interactive Ring - Snaps slightly to mouse with lag */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border border-neon-2/40 pointer-events-none z-[9998] mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 2 : 1,
          borderColor: isHovering ? "rgba(246, 114, 128, 0.8)" : "rgba(246, 114, 128, 0.4)",
          borderWidth: isHovering ? "2px" : "1px",
        }}
      />

      {/* Instant Main Dot - Precision indicator */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
