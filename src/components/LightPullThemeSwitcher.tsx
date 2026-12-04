import { useRef } from "react";
import {
  m,
  useAnimationControls,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react";
import { ChevronDown } from "lucide-react";

export function LightPullThemeSwitcher({
  theme,
  onToggle,
}: {
  theme: "light" | "dark";
  onToggle: () => void;
}) {
  const draggedRef = useRef(false);
  const swingControls = useAnimationControls();

  // Live drag coordinates for flexible Bézier wire bending (1:1 with button y)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Wire anchors at ceiling (32, 0) and terminates cleanly inside socket collar at (32 + x, 22 + y)
  const wirePath = useTransform([dragX, dragY], ([latestX, latestY]) => {
    const x = Number(latestX) || 0;
    const y = Number(latestY) || 0;
    const endX = 32 + x;
    const endY = 22 + Math.max(0, y);
    const ctrlX = 32 + x * 0.35 + (x === 0 ? 1.5 : -x * 0.12);
    const ctrlY = endY * 0.55;
    return `M 32 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
  });

  // Hide pull cue smoothly while dragging so it never clashes with motion
  const cueOpacity = useTransform(dragY, [0, 10], [0.7, 0]);

  const triggerShake = () => {
    void swingControls.start({
      rotate: [0, -8.5, 7, -4.5, 2.2, -1, 0],
      transition: { duration: 1.25, ease: "easeOut" },
    });
  };

  const handleDragStart = () => {
    draggedRef.current = false;
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.y) > 8 || Math.abs(info.offset.x) > 8) {
      draggedRef.current = true;
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 14) {
      onToggle();
    }
    triggerShake();
    setTimeout(() => {
      draggedRef.current = false;
    }, 50);
  };

  const handleClick = () => {
    if (draggedRef.current) return;
    onToggle();
    triggerShake();
  };

  const isLightOn = theme === "light";

  return (
    <div className="no-print fixed top-16 right-2 sm:right-5 z-40 flex flex-col items-center select-none pointer-events-none">
      {/* Outer natural pendulum sway anchored at navbar edge */}
      <m.div
        style={{ transformOrigin: "50% 0%" }}
        animate={{ rotate: [-3.2, 3.2, -3.2] }}
        transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
        className="relative flex flex-col items-center w-16"
      >
        {/* Inner impulse-shake wrapper */}
        <m.div
          style={{ transformOrigin: "50% 0%" }}
          animate={swingControls}
          className="relative flex flex-col items-center w-16"
        >
          {/* Flexible Bézier wire SVG connecting navbar ceiling mount to bulb collar */}
          <svg
            width="64"
            height="24"
            viewBox="0 0 64 24"
            className="overflow-visible pointer-events-none block"
            aria-hidden="true"
          >
            {/* Ceiling mount bracket */}
            <rect
              x="27"
              y="0"
              width="10"
              height="3.5"
              rx="1"
              fill={isLightOn ? "#1A1A1A" : "#3F3F46"}
            />
            {/* Dynamic flexible cord shadow */}
            <m.path
              d={wirePath}
              fill="none"
              stroke="rgba(0,0,0,0.22)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Dynamic flexible braided cord */}
            <m.path
              d={wirePath}
              fill="none"
              stroke={isLightOn ? "#262626" : "#52525B"}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="3 1.5"
            />
          </svg>

          <m.button
            type="button"
            onClick={handleClick}
            onMouseEnter={triggerShake}
            style={{
              x: dragX,
              y: dragY,
              marginTop: "-2px",
              touchAction: "none",
              transformOrigin: "50% 0%",
              filter: isLightOn
                ? "drop-shadow(0 6px 14px rgba(255, 196, 46, 0.72))"
                : "drop-shadow(0 8px 12px rgba(0, 0, 0, 0.65))",
            }}
            drag
            dragConstraints={{ top: 0, bottom: 26, left: -14, right: 14 }}
            dragElastic={0.14}
            dragSnapToOrigin
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            whileHover={{ rotate: 3 }}
            whileTap={{ scale: 0.96 }}
            aria-label={
              isLightOn
                ? "Pull bulb to turn off light (dark mode)"
                : "Pull bulb to turn on light (light mode)"
            }
            aria-pressed={!isLightOn}
            title={
              isLightOn
                ? "Bulb ON · Pull or tap for dark mode"
                : "Bulb OFF · Pull or tap for light mode"
            }
            className="pointer-events-auto relative w-12 sm:w-14 cursor-grab active:cursor-grabbing flex flex-col items-center bg-transparent border-0 p-0"
          >
            {/* Ambient warm room glow anchored directly behind the bulb glass */}
            {isLightOn && (
              <m.div
                aria-hidden="true"
                animate={{ opacity: [0.85, 1, 0.85], scale: [0.97, 1.04, 0.97] }}
                transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                className="absolute top-[22%] left-1/2 -translate-x-1/2 w-20 h-20 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,220,90,0.55) 0%, rgba(255,190,40,0.2) 45%, rgba(255,190,40,0) 75%)",
                  filter: "blur(6px)",
                }}
              />
            )}

            <svg
              viewBox="0 0 64 88"
              className="relative z-10 w-12 h-16 sm:w-14 sm:h-[74px] overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="socket-metal" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={isLightOn ? "#5c4827" : "#2b2c30"} />
                  <stop offset="28%" stopColor={isLightOn ? "#d6b26a" : "#62656e"} />
                  <stop offset="55%" stopColor={isLightOn ? "#f3dc9f" : "#80848f"} />
                  <stop offset="82%" stopColor={isLightOn ? "#9c7a3c" : "#3d3f45"} />
                  <stop offset="100%" stopColor={isLightOn ? "#473619" : "#222327"} />
                </linearGradient>

                <linearGradient id="collar-metal" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e1e1e" />
                  <stop offset="35%" stopColor="#4a4a4e" />
                  <stop offset="70%" stopColor="#262629" />
                  <stop offset="100%" stopColor="#111113" />
                </linearGradient>

                <radialGradient id="bulb-glass-lit" cx="50%" cy="54%" r="54%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                  <stop offset="22%" stopColor="#FFF4A3" stopOpacity="0.96" />
                  <stop offset="55%" stopColor="#FFD24C" stopOpacity="0.92" />
                  <stop offset="85%" stopColor="#F59E0B" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#C97308" stopOpacity="0.94" />
                </radialGradient>

                <radialGradient id="bulb-glass-off" cx="38%" cy="46%" r="60%">
                  <stop offset="0%" stopColor="#585d68" stopOpacity="0.52" />
                  <stop offset="48%" stopColor="#2b2e36" stopOpacity="0.72" />
                  <stop offset="86%" stopColor="#17191e" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#0d0e11" stopOpacity="0.94" />
                </radialGradient>

                <radialGradient id="filament-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="45%" stopColor="#FFE875" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FF9900" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="glass-specular" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isLightOn ? "0.9" : "0.52"} />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path d="M27 0 H37 L39 5 H25 Z" fill="url(#collar-metal)" />

              <rect
                x="23"
                y="5"
                width="18"
                height="14"
                rx="2"
                fill="url(#socket-metal)"
                stroke="rgba(0,0,0,0.45)"
                strokeWidth="0.7"
              />
              <path
                d="M23 8.2 L41 9.6 M23 11.4 L41 12.8 M23 14.6 L41 16.0"
                stroke="rgba(0,0,0,0.45)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M24 9.2 L40 10.6 M24 12.4 L40 13.8 M24 15.6 L40 17.0"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.7"
                strokeLinecap="round"
              />

              <rect x="22" y="18.5" width="20" height="4" rx="1.5" fill="url(#collar-metal)" />

              <path
                d="M22.5 22.5 C22 27.5 19.5 31 15.5 35.5 C10.8 40.8 9 47.2 9.8 54.2 C11.1 65.5 20.4 74 32 74 C43.6 74 52.9 65.5 54.2 54.2 C55 47.2 53.2 40.8 48.5 35.5 C44.5 31 42 27.5 41.5 22.5 Z"
                fill={isLightOn ? "url(#bulb-glass-lit)" : "url(#bulb-glass-off)"}
                stroke={isLightOn ? "rgba(180, 110, 12, 0.75)" : "rgba(255, 255, 255, 0.34)"}
                strokeWidth="1.3"
              />

              <path
                d="M28.5 23 L29.8 36 H34.2 L35.5 23"
                fill={isLightOn ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.08)"}
                stroke={isLightOn ? "rgba(255,240,180,0.5)" : "rgba(255,255,255,0.16)"}
                strokeWidth="0.7"
              />

              <path
                d="M30 35 L24 49 M34 35 L40 49 M32 36 V44"
                fill="none"
                stroke={isLightOn ? "#92400E" : "#6B7280"}
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {isLightOn && <circle cx="32" cy="49" r="14" fill="url(#filament-glow)" />}

              <path
                d="M24 49 C25.2 46, 26.5 52, 27.8 49 C29.1 46, 30.3 52, 31.6 49 C32.9 46, 34.1 52, 35.4 49 C36.7 46, 38 52, 40 49"
                fill="none"
                stroke={isLightOn ? "#FFFFFF" : "#52525B"}
                strokeWidth={isLightOn ? "2" : "1.3"}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M15.5 41 C13 46 13.2 53 16 59"
                fill="none"
                stroke="url(#glass-specular)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle
                cx="18"
                cy="37.5"
                r="1.6"
                fill="#FFFFFF"
                opacity={isLightOn ? 0.85 : 0.45}
              />
              <path
                d="M23 68.5 C28 71 36 71 41 68.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity={isLightOn ? 0.45 : 0.22}
              />
            </svg>

            {/* Pull cue rides cleanly beneath the bulb and fades while pulling */}
            <m.span
              aria-hidden="true"
              style={{ opacity: cueOpacity, color: "var(--neo-text)" }}
              animate={{ y: [0, 2.5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="-mt-1 block pointer-events-none"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </m.span>
          </m.button>
        </m.div>
      </m.div>
    </div>
  );
}
