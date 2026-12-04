import { m } from "motion/react";
import { ArrowLeft, Download, ExternalLink, FileText, Lock, Printer } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_PROJECT,
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "../data/portfolio";

const resumeProjects = [FEATURED_PROJECT, ...PROJECTS];

function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#1A1A1A] border-b-[2px] border-[#1A1A1A] pb-1 mb-3 mt-6 first:mt-0">
      {title}
    </h2>
  );
}

export function ResumeViewer({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <section
      id="resume"
      className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 print:pt-0 print:pb-0 print:px-0"
      style={{ backgroundColor: "var(--neo-bg)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="no-print">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Resume" }]}
            onNavigate={onNavigate}
          />
        </div>

        {/* Sticky action bar (hidden when printing to PDF) */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="no-print mb-6 border-[3px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{
            backgroundColor: "var(--neo-surface)",
            borderColor: "var(--neo-border)",
            boxShadow: "5px 5px 0px var(--neo-shadow)",
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 border-[2px] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]"
              style={{
                backgroundColor: "var(--neo-accent)",
                borderColor: "var(--neo-border)",
                fontFamily: "var(--font-mono)",
              }}
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Read-Only View
            </span>
            <span
              style={{ fontFamily: "var(--font-mono)" }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold opacity-85"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              {PROFILE.resumeDownloadFilename}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              style={{
                fontFamily: "var(--font-mono)",
                borderColor: "var(--neo-border)",
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border-[2px] text-xs font-bold uppercase tracking-wider hover:opacity-80"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              style={{
                fontFamily: "var(--font-mono)",
                borderColor: "var(--neo-border)",
                boxShadow: "3px 3px 0px var(--neo-shadow)",
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 border-[2px] text-xs font-bold uppercase tracking-wider bg-transparent"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Save PDF
            </button>

            <a
              href={PROFILE.resumeDocxPath}
              download={PROFILE.resumeDownloadFilename}
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--neo-accent)",
                borderColor: "var(--neo-border)",
                boxShadow: "3px 3px 0px var(--neo-shadow)",
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 border-[2px] text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download DOCX
            </a>
          </div>
        </m.div>

        {/* Read-only formatted document sheet */}
        <m.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Arjun S Resume Read-Only Document"
          className="resume-sheet bg-white text-[#1A1A1A] border-[3px] p-6 sm:p-10 md:p-12 print:border-0 print:shadow-none print:p-0"
          style={{
            borderColor: "var(--neo-border)",
            boxShadow: "8px 8px 0px var(--neo-shadow)",
            fontFamily:
              '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          }}
        >
          <header className="border-b-[2px] border-[#1A1A1A] pb-4 mb-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h1
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A1A]"
              >
                {PROFILE.name.toUpperCase()}
              </h1>
              <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#333]">
                {PROFILE.title}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#222] mt-2">
              <a href={PROFILE.phoneHref} className="hover:underline font-medium">
                {PROFILE.phone}
              </a>
              <span aria-hidden="true">•</span>
              <a href={`mailto:${PROFILE.email}`} className="hover:underline font-medium">
                {PROFILE.email}
              </a>
              <span aria-hidden="true">•</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:underline font-semibold text-[#0A66C2]"
              >
                LinkedIn <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true">•</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:underline font-semibold text-[#0A66C2]"
              >
                GitHub <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </header>

          <SectionHeader title="Professional Summary" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#222]">{PROFILE.resumeSummary}</p>

          <SectionHeader title="Work Experience" />
          <div className="space-y-4">
            {INTERNSHIPS.map((item) => (
              <div key={item.role} className="break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h3 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {item.role} | {item.organization}
                  </h3>
                  <span className="text-xs font-medium text-[#444] shrink-0">
                    {item.resumeMeta}
                  </span>
                </div>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-xs sm:text-sm leading-snug text-[#222]">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <SectionHeader title="Projects" />
          <div className="space-y-4">
            {resumeProjects.map((proj) => (
              <div key={proj.title} className="break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">{proj.title}</h3>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold">
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0A66C2] hover:underline"
                      >
                        [GitHub ↗]
                      </a>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0A66C2] hover:underline"
                        >
                          [Live ↗]
                        </a>
                      )}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#444] shrink-0">{proj.year}</span>
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-[#333] mt-0.5">
                  Tech Stack: <span className="font-normal">{proj.stackLine}</span>
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-xs sm:text-sm leading-snug text-[#222]">
                  {proj.resumeBullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <SectionHeader title="Technical Skills" />
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm leading-snug text-[#222]">
            {SKILL_GROUPS.map((group) => (
              <li key={group.label}>
                <strong className="font-semibold text-[#1A1A1A]">{group.label}:</strong>{" "}
                {group.items.join(", ")}
              </li>
            ))}
          </ul>

          <SectionHeader title="Education" />
          <div className="space-y-1.5 text-xs sm:text-sm text-[#222]">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between"
              >
                <p className="font-semibold text-[#1A1A1A]">
                  {edu.degree} | {edu.institution}
                </p>
                <span className="text-xs text-[#444] shrink-0">{edu.resumeMeta}</span>
              </div>
            ))}
          </div>

          <SectionHeader title="Certifications" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 list-disc pl-5 text-xs sm:text-sm text-[#222]">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>

          <SectionHeader title="Achievements & Extra-Curricular" />
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm leading-snug text-[#222]">
            {ACHIEVEMENTS.map((item) => (
              <li key={item.title}>
                <strong className="font-semibold text-[#1A1A1A]">{item.title}</strong>{" "}
                {item.detail}
                {item.url && item.linkLabel && (
                  <>
                    {" "}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A66C2] font-semibold hover:underline"
                    >
                      {item.linkLabel}
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </m.article>
      </div>
    </section>
  );
}
