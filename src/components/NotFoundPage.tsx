import { m } from "motion/react";
import { Breadcrumbs } from "./Breadcrumbs";

export function NotFoundPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <section className="min-h-[82vh] pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-3xl mx-auto w-full">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "404" }]}
          onNavigate={onNavigate}
        />

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="border-[3px] p-6 sm:p-10"
          style={{
            backgroundColor: "var(--neo-surface)",
            borderColor: "var(--neo-border)",
            boxShadow: "8px 8px 0px var(--neo-shadow)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              borderColor: "var(--neo-border)",
            }}
            className="inline-block bg-[#F0E040] text-[#1A1A1A] border-[2px] px-3 py-1 text-xs font-bold uppercase tracking-wider mb-5"
          >
            Error 404
          </span>

          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="font-black text-4xl sm:text-6xl leading-[1.08] mb-4"
          >
            Page Not Found
          </h1>

          <p
            style={{ fontFamily: "var(--font-mono)" }}
            className="text-sm sm:text-base leading-relaxed mb-8 opacity-85"
          >
            The page you requested does not exist on arjun.dev. Return to the main portfolio or
            jump directly to Arjun S&apos;s projects, experience, or contact details.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              style={{
                backgroundColor: "var(--neo-accent)",
                borderColor: "var(--neo-border)",
                boxShadow: "4px 4px 0px var(--neo-shadow)",
                fontFamily: "var(--font-mono)",
              }}
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 text-[#1A1A1A] border-[3px] text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-200"
            >
              Back to Home →
            </a>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/projects");
              }}
              style={{
                backgroundColor: "var(--neo-card)",
                borderColor: "var(--neo-border)",
                boxShadow: "4px 4px 0px var(--neo-shadow)",
                fontFamily: "var(--font-mono)",
              }}
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 border-[3px] text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              Projects
            </a>
            <a
              href="/experience"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/experience");
              }}
              style={{
                backgroundColor: "var(--neo-card)",
                borderColor: "var(--neo-border)",
                boxShadow: "4px 4px 0px var(--neo-shadow)",
                fontFamily: "var(--font-mono)",
              }}
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 border-[3px] text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              Experience
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              style={{
                backgroundColor: "var(--neo-card)",
                borderColor: "var(--neo-border)",
                boxShadow: "4px 4px 0px var(--neo-shadow)",
                fontFamily: "var(--font-mono)",
              }}
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 border-[3px] text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              Contact
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
