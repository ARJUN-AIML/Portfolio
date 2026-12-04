import { useRef, useState } from "react";
import { m, useInView } from "motion/react";
import { HERO_TAGS, PROFILE } from "../data/portfolio";

const tags = HERO_TAGS;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }
}

export function Hero({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [chipsHovered, setChipsHovered] = useState(false);
  const chipsContainerRef = useRef<HTMLDivElement>(null);
  const chipsInView = useInView(chipsContainerRef, { amount: 0.05 });

  return (
    <section className="min-h-[82vh] pt-28 sm:pt-32 pb-12 sm:pb-[60px] px-4 sm:px-6 lg:px-8 relative">
      <span
        style={{ fontFamily: "var(--font-mono)", fontSize: "12px", opacity: 0.55 }}
        className="absolute top-20 right-24 sm:right-28"
      >
        01
      </span>

      <style>{`
        .heading-with-underline {
          position: relative;
          display: inline-block;
        }
        .heading-with-underline::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 0;
          height: 3px;
          background-color: var(--neo-accent);
          transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .heading-with-underline:hover::after {
          width: 100%;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-3 space-y-6 sm:space-y-8 relative">
            <div className="space-y-2 pb-2 sm:pb-4 pr-16 sm:pr-20 lg:pr-0">
              <h1
                style={{ fontFamily: "var(--font-display)" }}
                className="heading-with-underline font-black text-4xl sm:text-6xl lg:text-7xl leading-[1.12]"
                aria-label={PROFILE.headline}
              >
                {(() => {
                  const words = PROFILE.headline.split(" ");
                  let charCursor = 0;
                  return words.map((word, wordIdx) => {
                    const wordStart = charCursor;
                    charCursor += word.length + 1;
                    return (
                      <span
                        key={wordIdx}
                        className="inline-flex whitespace-nowrap overflow-hidden align-baseline py-[0.08em] -my-[0.08em]"
                      >
                        {word.split("").map((char, charIdx) => {
                          const globalIdx = wordStart + charIdx;
                          const delay = 0.02 + globalIdx * 0.015;
                          return (
                            <m.span
                              key={charIdx}
                              aria-hidden="true"
                              className="inline-block"
                              style={{ willChange: "transform, opacity" }}
                              initial={{ opacity: 0, y: "105%" }}
                              animate={{ opacity: 1, y: "0%" }}
                              transition={{
                                y: {
                                  duration: 0.48,
                                  delay,
                                  ease: [0.16, 1, 0.3, 1],
                                },
                                opacity: {
                                  duration: 0.18,
                                  delay,
                                  ease: "easeOut",
                                },
                              }}
                            >
                              {char}
                            </m.span>
                          );
                        })}
                        {wordIdx < words.length - 1 ? "\u00A0" : null}
                      </span>
                    );
                  });
                })()}
              </h1>
            </div>

            <m.p
              style={{ fontFamily: "var(--font-mono)", fontWeight: 700, willChange: "transform, opacity" }}
              className="text-sm sm:text-lg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
            >
              {PROFILE.heroSubtitle}
            </m.p>

            <m.p
              style={{ fontFamily: "var(--font-display)", willChange: "transform, opacity" }}
              className="text-lg sm:text-2xl max-w-2xl text-pretty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
            >
              {PROFILE.heroBioPrefix}{" "}
              <span className="whitespace-nowrap">{PROFILE.heroBioHighlight}</span>{" "}
              {PROFILE.heroBioSuffix}
            </m.p>

            <m.div
              className="flex flex-col sm:flex-row sm:flex-wrap gap-4"
              style={{ willChange: "transform, opacity" }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
            >
              <m.button
                type="button"
                onClick={() => scrollToSection("projects")}
                style={{
                  backgroundColor: "var(--neo-accent)",
                  boxShadow: "5px 5px 0px var(--neo-shadow)",
                  borderColor: "var(--neo-border)",
                  fontFamily: "var(--font-mono)",
                }}
                className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 text-[#1A1A1A] border-[3px] text-sm font-bold uppercase tracking-wider transition-colors duration-200 touch-manipulation"
                whileHover={{
                  y: -2,
                  boxShadow: "8px 8px 0px var(--neo-shadow)",
                  transition: { type: "spring", stiffness: 360, damping: 24 },
                }}
              >
                View Projects →
              </m.button>

              <m.a
                href="/resume"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/resume");
                }}
                style={{
                  boxShadow: "5px 5px 0px var(--neo-shadow)",
                  borderColor: "var(--neo-border)",
                  fontFamily: "var(--font-mono)",
                }}
                className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent border-[3px] text-sm font-bold uppercase tracking-wider touch-manipulation"
                whileHover={{
                  y: -2,
                  boxShadow: "8px 8px 0px var(--neo-shadow)",
                  transition: { type: "spring", stiffness: 360, damping: 24 },
                }}
              >
                View Resume →
              </m.a>

              <m.button
                type="button"
                onClick={() => scrollToSection("contact")}
                style={{
                  boxShadow: "5px 5px 0px var(--neo-shadow)",
                  borderColor: "var(--neo-border)",
                  fontFamily: "var(--font-mono)",
                }}
                className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent border-[3px] text-sm font-bold uppercase tracking-wider touch-manipulation"
                whileHover={{
                  y: -2,
                  boxShadow: "8px 8px 0px var(--neo-shadow)",
                  transition: { type: "spring", stiffness: 360, damping: 24 },
                }}
              >
                Get In Touch →
              </m.button>
            </m.div>

            <m.div
              style={{ fontFamily: "var(--font-mono)" }}
              className="flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-wider opacity-80 pt-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/projects");
                }}
                style={{ textDecorationColor: "var(--neo-accent)" }}
                className="underline underline-offset-4 hover:opacity-100"
              >
                Projects Page
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/experience"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/experience");
                }}
                style={{ textDecorationColor: "var(--neo-accent)" }}
                className="underline underline-offset-4 hover:opacity-100"
              >
                Experience &amp; Education
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/resume"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/resume");
                }}
                style={{ textDecorationColor: "var(--neo-accent)" }}
                className="underline underline-offset-4 hover:opacity-100"
              >
                Resume
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
                style={{ textDecorationColor: "var(--neo-accent)" }}
                className="underline underline-offset-4 hover:opacity-100"
              >
                Contact Page
              </a>
            </m.div>
          </div>

          {/* Mobile: crisp non-overlapping staggered grid for # chips */}
          <div className="flex flex-wrap justify-center gap-3 pt-2 lg:hidden">
            {tags.map((tag, idx) => (
              <m.div
                key={idx}
                className="border-[2px] px-4 py-2"
                style={{
                  backgroundColor: "var(--neo-surface)",
                  borderColor: "var(--neo-border)",
                  boxShadow: "4px 4px 0px var(--neo-shadow)",
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + idx * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                  }}
                >
                  {tag.text}
                </span>
              </m.div>
            ))}
          </div>

          {/* Desktop: GPU-only transform animation (fixed width = zero layout jump) */}
          <div ref={chipsContainerRef} className="hidden lg:block lg:col-span-2 relative">
            <div
              onMouseEnter={() => setChipsHovered(true)}
              onMouseLeave={() => setChipsHovered(false)}
              className="relative w-full h-[460px]"
            >
              {tags.map((tag, idx) => (
                <m.div
                  key={idx}
                  className="absolute top-0 left-0"
                  style={{ willChange: "transform, opacity" }}
                  initial={{
                    opacity: 0,
                    scale: 0.94,
                    x: tag.left,
                    y: tag.top + 14,
                    rotate: tag.tilt,
                  }}
                  animate={
                    chipsHovered
                      ? {
                          opacity: 1,
                          scale: 1,
                          x: 130,
                          y: 210 + tag.stackOffset,
                          rotate: 0,
                        }
                      : {
                          opacity: 1,
                          scale: 1,
                          x: tag.left,
                          y: tag.top,
                          rotate: tag.tilt,
                        }
                  }
                  transition={{
                    opacity: { delay: 0.14 + idx * 0.045, duration: 0.32, ease: "easeOut" },
                    scale: { type: "spring", stiffness: 220, damping: 24 },
                    x: {
                      type: "spring",
                      stiffness: 185,
                      damping: 24,
                      mass: 0.85,
                      delay: chipsHovered ? idx * 0.03 : (tags.length - 1 - idx) * 0.025,
                    },
                    y: {
                      type: "spring",
                      stiffness: 185,
                      damping: 24,
                      mass: 0.85,
                      delay: chipsHovered ? idx * 0.03 : (tags.length - 1 - idx) * 0.025,
                    },
                    rotate: {
                      type: "spring",
                      stiffness: 190,
                      damping: 22,
                    },
                  }}
                >
                  <m.div
                    className="border-[2px] px-4 py-2 text-center whitespace-nowrap transition-colors duration-200"
                    style={{
                      backgroundColor: "var(--neo-surface)",
                      borderColor: "var(--neo-border)",
                      boxShadow: "4px 4px 0px var(--neo-shadow)",
                      width: 176,
                      willChange: "transform",
                    }}
                    animate={
                      chipsHovered || !chipsInView
                        ? { y: 0 }
                        : { y: [-5, 5, -5] }
                    }
                    transition={
                      chipsHovered || !chipsInView
                        ? { type: "spring", stiffness: 260, damping: 24 }
                        : {
                            duration: 4.2 + idx * 0.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: tag.delay,
                          }
                    }
                    whileHover={{
                      x: 6,
                      scale: 1.03,
                      boxShadow: "6px 6px 0px var(--neo-shadow)",
                      transition: { type: "spring", stiffness: 360, damping: 24 },
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "13px",
                        fontWeight: 700,
                        letterSpacing: "0.02em",
                      }}
                    >
                      {tag.text}
                    </span>
                  </m.div>
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
