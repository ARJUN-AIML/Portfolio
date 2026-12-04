import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [circleActive, setCircleActive] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);

  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);

  const circleX = useSpring(cursorX, { stiffness: 180, damping: 22 });
  const circleY = useSpring(cursorY, { stiffness: 180, damping: 22 });

  const squareX = useSpring(cursorX, { stiffness: 45, damping: 10 });
  const squareY = useSpring(cursorY, { stiffness: 45, damping: 10 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("button, a, .nav-link")) {
        setCircleActive(false);
        setIsInteractive(true);
        return;
      }

      setIsInteractive(false);
      setCircleActive(Boolean(target.closest(".project-card")));
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  const showCircle = isVisible && circleActive;
  const showSquare = isVisible && !circleActive && !isInteractive;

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
          width: 72,
          height: 72,
          backgroundColor: "white",
          mixBlendMode: "difference",
          willChange: "transform, opacity",
        }}
        animate={{
          scale: showCircle ? 1 : 0,
          opacity: showCircle ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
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
        animate={showSquare ? { rotate: 360 } : { rotate: 0 }}
        transition={
          showSquare
            ? { rotate: { repeat: Infinity, duration: 2, ease: "linear" } }
            : { duration: 0 }
        }
      />
    </>
  );
}
