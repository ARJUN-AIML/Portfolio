import { m } from "motion/react";
import { Breadcrumbs } from "./Breadcrumbs";
import { INTERNSHIPS } from "../data/portfolio";

const internships = INTERNSHIPS;

export function Experience({
  standalone = false,
  onNavigate,
}: {
  standalone?: boolean;
  onNavigate?: (path: string) => void;
}) {
  const HeadingTag = standalone ? "h1" : "h2";

  return (
    <section
      id="experience"
      className={`${standalone ? "pt-28 pb-16" : "py-16 sm:py-20"} px-4 sm:px-6 lg:px-8`}
    >
      <div className="max-w-7xl mx-auto">
        {standalone && onNavigate && (
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Experience" }]}
            onNavigate={onNavigate}
          />
        )}

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mb-10 sm:mb-12">
            <span
              aria-hidden="true"
              style={{ fontFamily: "var(--font-display)" }}
              className="absolute -left-2 sm:-left-4 -top-6 sm:-top-8 font-black text-[100px] sm:text-[140px] leading-none opacity-[0.06] select-none z-0"
            >
              03
            </span>
            <HeadingTag
              style={{ fontFamily: "var(--font-display)" }}
              className="relative z-10 font-black text-3xl sm:text-5xl"
            >
              {standalone ? "Experience & Internships" : "Experience"}
            </HeadingTag>
          </div>

          <div
            className="relative border-l-[4px] pl-6 sm:pl-12 space-y-8 sm:space-y-10"
            style={{ borderColor: "var(--neo-border)" }}
          >
            {internships.map((item, idx) => (
              <m.div
                key={idx}
                className="relative"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  className="absolute -left-[14px] top-2 w-[12px] h-[12px] border-[2px]"
                  style={{
                    backgroundColor: "var(--neo-border)",
                    borderColor: "var(--neo-border)",
                  }}
                />

                <m.div
                  className="border-[3px] p-5 sm:p-8"
                  style={{
                    backgroundColor: "var(--neo-surface)",
                    borderColor: "var(--neo-border)",
                    boxShadow: "5px 5px 0px var(--neo-shadow)",
                  }}
                  whileHover={{
                    scale: 1.015,
                    boxShadow: "8px 8px 0px var(--neo-shadow)",
                    transition: { type: "spring", stiffness: 300 },
                  }}
                >
                  <div className="mb-4">
                    <h3
                      style={{ fontFamily: "var(--font-display)" }}
                      className="font-black text-xl sm:text-3xl mb-3"
                    >
                      {item.role}
                    </h3>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--neo-accent)",
                        borderColor: "var(--neo-border)",
                      }}
                      className="inline-block text-[#1A1A1A] border-[2px] px-3 sm:px-4 py-1 text-[11px] sm:text-xs uppercase tracking-wider leading-snug transition-colors duration-200"
                    >
                      {item.badge}
                    </span>
                  </div>

                  <ul
                    style={{ fontFamily: "var(--font-display)" }}
                    className="space-y-3 text-sm sm:text-lg"
                  >
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-3">
                        <span style={{ color: "var(--neo-accent)" }} className="font-black">·</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </m.div>
              </m.div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
