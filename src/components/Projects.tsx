import { useEffect, useRef, useState } from "react";
import { m, useInView } from "motion/react";
import { ExternalLink } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { FEATURED_PROJECT, PROFILE, PROJECTS, type ProjectEntry } from "../data/portfolio";

type ProjectItem = ProjectEntry;

const featuredProject = FEATURED_PROJECT;
const projects: ProjectItem[] = PROJECTS;

function AnswerFlowTicker() {
  const items = [
    "Sub-14ms Query Response",
    "TF-IDF + Cosine Similarity",
    "BM25 + Fuzzy Correction",
    "100% Offline · Zero APIs",
  ];
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isInView, items.length]);

  return (
    <div
      ref={containerRef}
      style={{
        background: "var(--neo-accent)",
        padding: "12px 16px",
        marginTop: 10,
        marginBottom: 10,
        position: "relative",
        overflow: "hidden",
        height: "42px",
      }}
    >
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(10px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10px); }
        }
      `}</style>
      {items.map((text, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            top: "12px",
            left: "16px",
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            fontWeight: 700,
            color: "#1A1A1A",
            textTransform: "uppercase",
            opacity: activeIdx === idx ? 1 : 0,
            animation: activeIdx === idx ? "fadeInOut 2s ease-in-out" : "none",
          }}
        >
          &gt; {text}
        </div>
      ))}
    </div>
  );
}

function ViewProjectButton({ url, liveUrl }: { url: string; liveUrl?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <m.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          borderColor: "var(--neo-border)",
          boxShadow: "3px 3px 0px var(--neo-shadow)",
          fontFamily: "var(--font-mono)",
        }}
        className="inline-flex items-center justify-center sm:justify-start gap-2 bg-transparent border-[2px] py-2.5 px-4 text-xs font-bold uppercase tracking-wider"
        whileHover={{
          y: -2,
          boxShadow: "5px 5px 0px var(--neo-shadow)",
          transition: { type: "spring", stiffness: 400 },
        }}
      >
        View Project <ExternalLink className="w-3 h-3" />
      </m.a>

      {liveUrl && (
        <m.a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "var(--neo-accent)",
            borderColor: "var(--neo-border)",
            boxShadow: "3px 3px 0px var(--neo-shadow)",
            fontFamily: "var(--font-mono)",
          }}
          className="inline-flex items-center justify-center sm:justify-start gap-2 text-[#1A1A1A] border-[2px] py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors duration-200"
          whileHover={{
            y: -2,
            boxShadow: "5px 5px 0px var(--neo-shadow)",
            transition: { type: "spring", stiffness: 400 },
          }}
        >
          Live <ExternalLink className="w-3 h-3" />
        </m.a>
      )}
    </div>
  );
}

function BentoProjectCard({
  project,
  index,
  uniformGrid = false,
}: {
  project: ProjectItem;
  index: number;
  uniformGrid?: boolean;
}) {
  return (
    <m.div
      className="project-card border-[2px] p-4 flex flex-col overflow-hidden"
      style={{
        backgroundColor: "var(--neo-card)",
        borderColor: "var(--neo-border)",
        gridColumn: uniformGrid ? "span 1" : `span ${project.colSpan}`,
        gridRow: uniformGrid ? "span 1" : `span ${project.rowSpan}`,
        boxShadow: "3px 3px 0 var(--neo-shadow)",
        borderRadius: 0,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{
        y: -6,
        boxShadow: "8px 8px 0px var(--neo-shadow)",
        transition: { duration: 0.2, ease: "easeOut" },
      }}
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              border: "1.5px solid var(--neo-border)",
              backgroundColor: "var(--neo-tag-bg)",
              color: "var(--neo-text)",
            }}
            className="px-2 py-[2px] font-bold uppercase"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3
        style={{ fontFamily: "var(--font-display)" }}
        className="font-black text-base sm:text-lg mb-2 leading-tight"
      >
        {project.title}
      </h3>

      {project.isLarge && (
        <div
          style={{
            background: "var(--neo-accent)",
            border: "none",
            borderRadius: 0,
            padding: "12px 16px",
            marginTop: 10,
            marginBottom: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 20,
              fontWeight: 700,
              color: "#1A1A1A",
              lineHeight: 1.2,
            }}
          >
            NLP + VECTOR SEARCH
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "#1A1A1A",
              opacity: 0.75,
              marginTop: 2,
            }}
          >
            Sub-14ms Client-Side Retrieval
          </span>
        </div>
      )}

      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 12,
          marginBottom: project.isLarge ? "16px" : "8px",
        }}
        className="leading-relaxed flex-1"
      >
        {project.description}
      </p>

      {project.isLarge && (
        <div style={{ marginBottom: "16px" }}>
          <AnswerFlowTicker />
        </div>
      )}

      {project.problemSolution && (
        <div
          style={{
            marginTop: project.isLarge ? "12px" : "10px",
            marginBottom: project.isLarge ? "20px" : "10px",
            paddingTop: 10,
            borderTop: "1px solid var(--neo-divider)",
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            lineHeight: 1.6,
          }}
        >
          <p style={{ marginBottom: 6 }}>
            <span
              style={{
                fontWeight: 700,
                opacity: 0.7,
                letterSpacing: "0.08em",
              }}
            >
              PROBLEM —{" "}
            </span>
            <span style={{ opacity: 0.85, fontWeight: 400 }}>
              {project.problemSolution.problem}
            </span>
          </p>
          <p>
            <span
              style={{
                fontWeight: 700,
                opacity: 0.7,
                letterSpacing: "0.08em",
              }}
            >
              SOLUTION —{" "}
            </span>
            <span style={{ opacity: 0.85, fontWeight: 400 }}>
              {project.problemSolution.solution}
            </span>
          </p>
        </div>
      )}

      {project.impact && (
        <p
          style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}
          className="opacity-60 mb-3"
        >
          {project.impact}
        </p>
      )}

      <ViewProjectButton url={project.url} liveUrl={project.liveUrl} />
    </m.div>
  );
}

export function Projects({
  standalone = false,
  onNavigate,
}: {
  standalone?: boolean;
  onNavigate?: (path: string) => void;
}) {
  const HeadingTag = standalone ? "h1" : "h2";

  return (
    <section
      id="projects"
      className={`${standalone ? "pt-28 pb-16" : "py-16 sm:py-20"} px-4 sm:px-6 lg:px-8 scroll-mt-20`}
    >
      <div className="max-w-7xl mx-auto">
        {standalone && onNavigate && (
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
            onNavigate={onNavigate}
          />
        )}

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-10 sm:mb-12"
        >
          <span
            aria-hidden="true"
            style={{ fontFamily: "var(--font-display)" }}
            className="absolute -left-2 sm:-left-4 -top-6 sm:-top-8 font-black text-[100px] sm:text-[140px] leading-none opacity-[0.06] select-none z-0"
          >
            05
          </span>
          <HeadingTag
            style={{ fontFamily: "var(--font-display)" }}
            className="relative z-10 font-black text-3xl sm:text-5xl"
          >
            {standalone ? "AI & Full-Stack Projects" : "Projects"}
          </HeadingTag>
          <p
            style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
            className="mt-2 opacity-55"
          >
            AI systems, RAG pipelines, and full-stack platforms built and shipped.
          </p>
        </m.div>

        <m.div
          className="project-card border-[3px] overflow-hidden mb-5 flex flex-col sm:flex-row"
          style={{
            backgroundColor: "var(--neo-card)",
            borderColor: "var(--neo-border)",
            boxShadow: "7px 7px 0px var(--neo-shadow)",
            minHeight: 180,
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{
            y: -6,
            boxShadow: "10px 10px 0px var(--neo-shadow)",
            transition: { duration: 0.2, ease: "easeOut" },
          }}
        >
          <div
            className="w-full sm:w-[40%] sm:order-last flex flex-col items-center justify-center py-8 sm:py-0 border-b-[3px] sm:border-b-0 sm:border-l-[3px] transition-colors duration-200"
            style={{ background: "var(--neo-accent)", borderColor: "var(--neo-border)" }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 28,
                fontWeight: 700,
                color: "#1A1A1A",
              }}
            >
              EDGE AI + CV
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "#1A1A1A",
              }}
              className="opacity-75 mt-1"
            >
              51% Faster · ~7.5 FPS CPU
            </span>
          </div>

          <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  letterSpacing: "0.15em",
                }}
                className="uppercase opacity-55 mb-2"
              >
                Featured Project
              </p>

              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 20,
                  fontWeight: 700,
                }}
                className="mb-3 leading-tight"
              >
                {featuredProject.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-3">
                {featuredProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      fontWeight: 700,
                      background: "var(--neo-accent)",
                      border: "2px solid var(--neo-border)",
                      padding: "2px 8px",
                      color: "#1A1A1A",
                    }}
                    className="uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p
                style={{ fontFamily: "sans-serif", fontSize: 12 }}
                className="leading-relaxed mb-2"
              >
                {featuredProject.description}
              </p>

              <div
                style={{
                  marginTop: 10,
                  paddingTop: 10,
                  borderTop: "1px solid var(--neo-divider)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  lineHeight: 1.6,
                }}
                className="mb-2"
              >
                <p style={{ marginBottom: 6 }}>
                  <span
                    style={{
                      fontWeight: 700,
                      opacity: 0.7,
                      letterSpacing: "0.08em",
                    }}
                  >
                    OPTIMIZATION —{" "}
                  </span>
                  <span style={{ opacity: 0.85, fontWeight: 400 }}>
                    Achieved 51% inference latency reduction (270ms → 132ms) on CPU-only hardware
                    via native OpenVINO IR pipeline (~7.5 FPS real-time detection, no GPU required).
                  </span>
                </p>
                <p>
                  <span
                    style={{
                      fontWeight: 700,
                      opacity: 0.7,
                      letterSpacing: "0.08em",
                    }}
                  >
                    RELIABILITY —{" "}
                  </span>
                  <span style={{ opacity: 0.85, fontWeight: 400 }}>
                    Engineered persistent 80-class tracking, intrusion-zone alerts, 20Hz telemetry,
                    auto snapshot gallery, CSV export, and validate-before-commit camera switching.
                  </span>
                </p>
              </div>

              <p
                style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}
                className="opacity-60 mb-4"
              >
                {featuredProject.impact}
              </p>
            </div>

            <ViewProjectButton url={featuredProject.url} liveUrl={featuredProject.liveUrl} />
          </div>
        </m.div>

        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.1em",
          }}
          className="uppercase opacity-50 mb-3"
        >
          More Projects
        </p>

        <div
          className="hidden sm:grid gap-[14px]"
          style={{
            gridTemplateColumns: projects.length === 5 ? "repeat(6, 1fr)" : "repeat(3, 1fr)",
          }}
        >
          {projects.map((project, idx) => (
            <BentoProjectCard
              key={project.title}
              project={project}
              index={idx}
              uniformGrid={projects.length !== 5}
            />
          ))}

          <m.div
            className="text-[#1A1A1A] border-[2px] p-4 flex flex-col justify-between transition-colors duration-200"
            style={{
              backgroundColor: "var(--neo-accent)",
              borderColor: "var(--neo-border)",
              gridColumn: "span 1",
              gridRow: "span 1",
              boxShadow: "3px 3px 0 var(--neo-shadow)",
              borderRadius: 0,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{
              y: -6,
              boxShadow: "8px 8px 0px var(--neo-shadow)",
              transition: { duration: 0.2, ease: "easeOut" },
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: 700,
                }}
                className="opacity-65 mb-1"
              >
                MORE COMING
              </p>
              <h3
                style={{ fontFamily: "var(--font-display)" }}
                className="font-black text-lg mb-4"
              >
                {`${1 + projects.length} shipped & counting.`}
              </h3>
            </div>
            <m.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-mono)",
                borderColor: "#1A1A1A",
                boxShadow: "3px 3px 0 #1A1A1A",
              }}
              className="inline-flex items-center gap-1 border-[2px] bg-transparent py-2 px-4 text-xs font-bold uppercase tracking-wider self-start"
              whileHover={{
                y: -2,
                boxShadow: "5px 5px 0 #1A1A1A",
                transition: { type: "spring", stiffness: 400 },
              }}
            >
              GitHub ↗
            </m.a>
          </m.div>
        </div>

        <div className="flex flex-col gap-4 sm:hidden">
          {projects.map((project, idx) => (
            <m.div
              key={idx}
              className="project-card border-[2px] p-4 flex flex-col"
              style={{
                backgroundColor: "var(--neo-card)",
                borderColor: "var(--neo-border)",
                boxShadow: "3px 3px 0 var(--neo-shadow)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <div className="flex flex-wrap gap-1 mb-3">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      border: "1.5px solid var(--neo-border)",
                      backgroundColor: "var(--neo-tag-bg)",
                      color: "var(--neo-text)",
                    }}
                    className="px-2 py-[2px] font-bold uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3
                style={{ fontFamily: "var(--font-display)" }}
                className="font-black text-lg mb-2"
              >
                {project.title}
              </h3>
              <p
                style={{ fontFamily: "var(--font-display)", fontSize: 12 }}
                className="leading-relaxed mb-2 flex-1"
              >
                {project.description}
              </p>
              {project.impact && (
                <p
                  style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}
                  className="opacity-60 mb-3"
                >
                  {project.impact}
                </p>
              )}
              <ViewProjectButton url={project.url} liveUrl={project.liveUrl} />
            </m.div>
          ))}

          <div
            className="text-[#1A1A1A] border-[2px] p-4 flex flex-col gap-3 transition-colors duration-200"
            style={{
              backgroundColor: "var(--neo-accent)",
              borderColor: "var(--neo-border)",
              boxShadow: "3px 3px 0 var(--neo-shadow)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: 700,
              }}
              className="opacity-65"
            >
              MORE COMING
            </p>
            <h3
              style={{ fontFamily: "var(--font-display)" }}
              className="font-black text-lg"
            >
              {`${1 + projects.length} shipped & counting.`}
            </h3>
            <p
              style={{ fontFamily: "var(--font-display)", fontSize: 12 }}
              className="leading-relaxed"
            >
              New AI systems and web platforms ship regularly. Check GitHub for latest work.
            </p>
            <m.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-mono)",
                borderColor: "#1A1A1A",
                boxShadow: "3px 3px 0 #1A1A1A",
              }}
              className="inline-flex items-center gap-1 border-[2px] bg-transparent py-2 px-4 text-xs font-bold uppercase tracking-wider self-start"
              whileHover={{
                y: -2,
                boxShadow: "5px 5px 0 #1A1A1A",
                transition: { type: "spring", stiffness: 400 },
              }}
            >
              GitHub ↗
            </m.a>
          </div>
        </div>
      </div>
    </section>
  );
}
