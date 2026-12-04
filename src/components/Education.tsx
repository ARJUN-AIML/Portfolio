import { m } from "motion/react";
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from "../data/portfolio";

const certifications = CERTIFICATIONS;
const achievements = ACHIEVEMENTS.map((item) => `${item.title} ${item.detail}`);

export function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--neo-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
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
              04
            </span>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="relative z-10 font-black text-3xl sm:text-5xl"
            >
              Education
            </h2>
          </div>

          <m.div
            className="border-[2px] p-5 sm:p-8"
            style={{
              backgroundColor: "var(--neo-surface)",
              borderColor: "var(--neo-border)",
              boxShadow: "4px 4px 0px var(--neo-shadow)",
              borderRadius: 0,
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{
              scale: 1.01,
              boxShadow: "6px 6px 0px var(--neo-shadow)",
              transition: { type: "spring", stiffness: 300 },
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={
                    idx === 1
                      ? "border-t-[2px] pt-6 md:border-t-0 md:pt-0 md:border-l-[2px] md:pl-6"
                      : ""
                  }
                  style={idx === 1 ? { borderColor: "var(--neo-border)" } : undefined}
                >
                  <h3
                    style={{ fontFamily: "var(--font-display)" }}
                    className={
                      idx === 0
                        ? "font-black text-xl sm:text-3xl mb-3"
                        : "font-black text-lg sm:text-2xl mb-3"
                    }
                  >
                    {edu.degree}
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-mono)" }}
                    className="text-sm sm:text-lg mb-3"
                  >
                    {edu.institution}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        borderColor: "var(--neo-border)",
                      }}
                      className="inline-block bg-[#F0E040] text-[#1A1A1A] border-[2px] px-4 py-1 text-xs uppercase tracking-wider"
                    >
                      {edu.periodBadge}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        backgroundColor: "var(--neo-accent)",
                        borderColor: "var(--neo-border)",
                      }}
                      className="inline-block text-[#1A1A1A] border-[2px] px-4 py-1 text-xs uppercase tracking-wider transition-colors duration-200"
                    >
                      {edu.statusBadge}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t-[2px]"
              style={{ borderColor: "var(--neo-border)" }}
            >
              <div>
                <h4
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="font-bold text-sm uppercase tracking-wider mb-3 opacity-70"
                >
                  Certifications
                </h4>
                <ul
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="space-y-2 text-xs sm:text-sm"
                >
                  {certifications.map((cert, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span style={{ color: "var(--neo-accent)" }} className="font-black">·</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="font-bold text-sm uppercase tracking-wider mb-3 opacity-70"
                >
                  Achievements &amp; Extra-Curricular
                </h4>
                <ul
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="space-y-2 text-xs sm:text-sm"
                >
                  {achievements.map((act, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span style={{ color: "var(--neo-accent)" }} className="font-black">·</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
