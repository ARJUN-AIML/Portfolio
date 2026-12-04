import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [circleSize, setCircleSize] = useState(0);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);

  const circleX = useSpring(cursorX, { stiffness: 150, damping: 20 });
  const circleY = useSpring(cursorY, { stiffness: 150, damping: 20 });

  const squareX = useSpring(cursorX, { stiffness: 30, damping: 8 });
  const squareY = useSpring(cursorY, { stiffness: 30, damping: 8 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("button, a, .nav-link")) {
        setCircleSize(0);
        setIsInteractive(true);
        return;
      }

      setIsInteractive(false);

      if (target.closest(".project-card")) {
        setCircleSize(72);
        return;
      }

      setCircleSize(0);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  const showCircle = circleSize > 0;
  const showSquare = isVisible && !showCircle && !isInteractive;

  return (
    <>
      <m.div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: circleX,
          y: circleY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "white",
          mixBlendMode: "difference",
          willChange: "transform, opacity",
        }}
        animate={{
          width: showCircle ? `${circleSize}px` : "0px",
          height: showCircle ? `${circleSize}px` : "0px",
          opacity: isVisible && showCircle ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
      <m.div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: squareX,
          y: squareY,
          translateX: "-50%",
          translateY: "-50%",
          width: "24px",
          height: "24px",
          backgroundColor: "transparent",
          border: "2.5px solid #ffffff",
          mixBlendMode: "difference",
          borderRadius: 0,
          opacity: showSquare ? 1 : 0,
          willChange: "transform, opacity",
        }}
        animate={{ rotate: 360 }}
        transition={{
          rotate: { repeat: Infinity, duration: 2, ease: "linear" },
        }}
      />
    </>
  );
}
