import { useState, type ImgHTMLAttributes } from "react";
import { m } from "motion/react";
import profileImg from "../assets/profile.jpg";
import { ABOUT_BADGES, ABOUT_PARAGRAPHS } from "../data/portfolio";

const FALLBACK_SVG =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

function ImageWithFallback({
  src,
  alt,
  style,
  className,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`inline-block bg-gray-100 text-center align-middle ${className ?? ""}`}
        style={style}
      >
        <div className="flex items-center justify-center w-full h-full">
          <img
            src={FALLBACK_SVG}
            alt={alt}
            {...rest}
            data-original-url={src}
          />
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      onError={() => setHasError(true)}
    />
  );
}

const aboutBadges = ABOUT_BADGES;

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <m.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12"
        >
          <m.div
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <m.div
              className="border-[3px] overflow-hidden max-w-xs sm:max-w-sm mx-auto lg:mx-0"
              style={{
                borderColor: "var(--neo-border)",
                boxShadow: "8px 8px 0px var(--neo-shadow)",
              }}
              whileHover={{
                rotate: 2,
                boxShadow: "12px 12px 0px var(--neo-shadow)",
                transition: { duration: 0.3, ease: "easeOut" },
              }}
            >
              <ImageWithFallback
                src={profileImg}
                alt="Portrait of Arjun S, AI Engineer wearing a dark blazer"
                className="w-full h-auto object-cover select-none"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
              />
            </m.div>
          </m.div>

          <div className="relative">
            <div
              aria-hidden="true"
              style={{ fontFamily: "var(--font-display)" }}
              className="absolute -left-2 sm:-left-4 -top-12 sm:-top-16 font-black text-[100px] sm:text-[140px] leading-none opacity-[0.06] select-none z-0"
            >
              02
            </div>

            <m.div
              className="relative z-10 space-y-5 sm:space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="font-black text-3xl sm:text-5xl mb-4 sm:mb-6"
              >
                About
              </h2>

              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-base sm:text-lg leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </m.div>
          </div>

          <m.div
            className="flex flex-wrap gap-3 sm:gap-4 mt-4 sm:mt-8 lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {aboutBadges.map((badge, idx) => (
              <m.div
                key={idx}
                className="text-[#1A1A1A] border-[2px] px-[14px] py-2 font-medium transition-colors duration-200"
                style={{
                  backgroundColor: "var(--neo-accent)",
                  borderColor: "var(--neo-border)",
                  boxShadow: "3px 3px 0px var(--neo-shadow)",
                  rotate: badge.rotate,
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + idx * 0.1 }}
                whileHover={{
                  y: -3,
                  transition: { type: "spring", stiffness: 400 },
                }}
              >
                {badge.text}
              </m.div>
            ))}
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
