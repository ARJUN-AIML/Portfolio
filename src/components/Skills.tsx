import { useState } from "react";
import { m } from "motion/react";
import { MARQUEE_TOOLS, SKILL_GROUPS, type ToolItem } from "../data/portfolio";

const allSkills = SKILL_GROUPS.flatMap((group) => group.items);

const chunkSize = Math.ceil(allSkills.length / 3);

const marqueeRows: { chips: string[]; dir: "left" | "right" }[] = [
  { chips: allSkills.slice(0, chunkSize), dir: "left" },
  { chips: allSkills.slice(chunkSize, chunkSize * 2), dir: "right" },
  { chips: allSkills.slice(chunkSize * 2), dir: "left" },
];

const tools: ToolItem[] = MARQUEE_TOOLS;

function ToolTile({ tool, index }: { tool: ToolItem; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <m.div
      className="border-[2px] flex flex-col items-center justify-center gap-2 p-3"
      style={{
        backgroundColor: "var(--neo-card)",
        borderColor: "var(--neo-border)",
        boxShadow: "3px 3px 0px var(--neo-shadow)",
        width: "80px",
        height: "80px",
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 + index * 0.05 }}
      whileHover={{
        backgroundColor: "var(--neo-accent)",
        color: "#1A1A1A",
        boxShadow: "5px 5px 0px var(--neo-shadow)",
        transition: { type: "spring", stiffness: 400 },
      }}
    >
      {tool.img && !imgError ? (
        <img
          src={tool.img}
          alt={`${tool.name} logo`}
          className="w-7 h-7 object-contain"
          onError={() => setImgError(true)}
        />
      ) : (
        <span
          style={{ fontFamily: "var(--font-mono)" }}
          className="text-sm font-black tracking-wider leading-7"
        >
          {tool.abbr}
        </span>
      )}
      <span
        style={{ fontFamily: "var(--font-mono)" }}
        className="text-[9px] text-center uppercase leading-tight font-bold"
      >
        {tool.name}
      </span>
    </m.div>
  );
}

function MarqueeRow({ chips, dir }: { chips: string[]; dir: "left" | "right" }) {
  const repeated = [...chips, ...chips, ...chips];
  const animClass = dir === "left" ? "marquee-left" : "marquee-right";

  return (
    <div className="overflow-hidden w-full">
      <div className={`flex gap-3 ${animClass}`} style={{ width: "max-content", willChange: "transform" }}>
        {repeated.map((chip, idx) => (
          <span
            key={idx}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              fontWeight: 700,
              backgroundColor: "var(--neo-card)",
              color: "var(--neo-text)",
              border: "2px solid var(--neo-border)",
              padding: "6px 16px",
              borderRadius: 0,
              display: "inline-block",
              whiteSpace: "nowrap",
            }}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 scroll-mt-20 overflow-hidden">
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.333%, 0, 0); }
        }
        @keyframes marquee-right {
          0%   { transform: translate3d(-33.333%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .marquee-left {
          animation: marquee-left 35s linear infinite;
        }
        .marquee-right {
          animation: marquee-right 35s linear infinite;
        }
        .marquee-left:hover,
        .marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <m.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            aria-hidden="true"
            style={{ fontFamily: "var(--font-display)" }}
            className="absolute -left-2 sm:-left-4 -top-6 sm:-top-8 font-black text-[100px] sm:text-[140px] leading-none opacity-[0.06] select-none z-0"
          >
            06
          </span>
          <h2
            style={{ fontFamily: "var(--font-display)" }}
            className="relative z-10 font-black text-3xl sm:text-5xl"
          >
            Skills
          </h2>
        </m.div>
      </div>

      <m.div
        className="mb-12 sm:mb-16 space-y-4 w-full overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {marqueeRows.map((row, idx) => (
          <MarqueeRow key={idx} chips={row.chips} dir={row.dir} />
        ))}
      </m.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {tools.map((tool, idx) => (
            <ToolTile key={idx} tool={tool} index={idx} />
          ))}
        </m.div>
      </div>
    </section>
  );
}
