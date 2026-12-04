import { m } from "motion/react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { PROFILE } from "../data/portfolio";

const GMAIL_COMPOSE_URL = PROFILE.gmailComposeUrl;

export function Contact({
  standalone = false,
  onNavigate,
}: {
  standalone?: boolean;
  onNavigate?: (path: string) => void;
}) {
  const HeadingTag = standalone ? "h1" : "h2";

  return (
    <section
      id="contact"
      className={`${
        standalone ? "min-h-[85vh] pt-28 pb-16" : "py-16 sm:py-20"
      } px-4 sm:px-6 lg:px-8 scroll-mt-20 border-t-[3px]`}
      style={{
        backgroundColor: "var(--neo-contact-bg)",
        color: "var(--neo-contact-text)",
        borderColor: "var(--neo-border)",
      }}
    >
      <style>{`
        .tooltip-label {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Caveat', cursive;
          font-size: 24px;
          font-weight: 700;
          color: #F0E040;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transform: translateX(-50%) translateY(8px);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .social-icon-wrapper:hover .tooltip-label {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        .social-icon-wrapper:hover .icon-scale {
          transform: scale(1.15);
          transition: transform 0.2s ease;
        }

        .social-btn {
          border: 3px solid #F5F0E8;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .social-btn:hover {
          background-color: var(--neo-accent);
          border-color: var(--neo-accent);
          color: #1A1A1A;
        }

        .icon-scale {
          transition: transform 0.2s ease;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {standalone && onNavigate && (
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
            onNavigate={onNavigate}
            dark
          />
        )}

        <m.div
          className="text-center space-y-6 sm:space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeadingTag
            style={{ fontFamily: "var(--font-display)" }}
            className="font-black text-4xl sm:text-6xl lg:text-7xl"
          >
            {standalone ? "Contact Arjun S" : "Let's build something."}
          </HeadingTag>

          <m.p
            style={{ fontFamily: "var(--font-display)" }}
            className="text-lg sm:text-2xl max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            AI Engineer open for internships, collabs, and building reliable software that makes a
            measurable difference.
          </m.p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <m.a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "var(--neo-accent)",
                borderColor: "var(--neo-accent)",
                boxShadow: "5px 5px 0px var(--neo-accent)",
                fontFamily: "var(--font-mono)",
              }}
              className="inline-flex items-center justify-center max-w-full text-[#1A1A1A] border-[3px] px-4 py-3 sm:px-8 sm:py-4 text-xs sm:text-base font-bold uppercase tracking-wider break-all transition-colors duration-200"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: 0.18, type: "spring", stiffness: 220, damping: 22 }}
              whileHover={{
                y: -2,
                boxShadow: "8px 8px 0px var(--neo-accent)",
                transition: { type: "spring", stiffness: 360, damping: 24 },
              }}
            >
              <Mail className="inline w-4 h-4 sm:w-5 sm:h-5 mr-2 shrink-0" />
              {PROFILE.email}
            </m.a>
          </div>

          <m.div
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 sm:pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <m.div className="social-icon-wrapper relative w-full sm:w-auto" whileHover={{ y: -2 }}>
              <span className="tooltip-label">See my code!</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-mono)" }}
                className="social-btn flex items-center justify-center gap-2 px-6 py-3 uppercase text-sm"
              >
                <Github className="w-5 h-5 icon-scale" />
                GitHub
              </a>
            </m.div>

            <m.div className="social-icon-wrapper relative w-full sm:w-auto" whileHover={{ y: -2 }}>
              <span className="tooltip-label">Let&apos;s connect!</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-mono)" }}
                className="social-btn flex items-center justify-center gap-2 px-6 py-3 uppercase text-sm"
              >
                <Linkedin className="w-5 h-5 icon-scale" />
                LinkedIn
              </a>
            </m.div>

            <m.div className="social-icon-wrapper relative w-full sm:w-auto" whileHover={{ y: -2 }}>
              <span className="tooltip-label">Call me!</span>
              <a
                href={PROFILE.phoneHref}
                style={{ fontFamily: "var(--font-mono)" }}
                className="social-btn flex items-center justify-center gap-2 px-6 py-3 uppercase text-sm"
              >
                <Phone className="w-5 h-5 icon-scale" />
                {PROFILE.phone}
              </a>
            </m.div>

            <m.div className="social-icon-wrapper relative w-full sm:w-auto" whileHover={{ y: -2 }}>
              <span className="tooltip-label">Say hello!</span>
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-mono)" }}
                className="social-btn flex items-center justify-center gap-2 px-6 py-3 uppercase text-sm"
              >
                <Mail className="w-5 h-5 icon-scale" />
                Gmail
              </a>
            </m.div>
          </m.div>

          <m.footer
            className="pt-12 sm:pt-16 border-t-[3px] border-[#F5F0E8]/20 mt-12 sm:mt-16 space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            {onNavigate && (
              <div
                style={{ fontFamily: "var(--font-mono)" }}
                className="flex flex-wrap justify-center gap-4 text-xs uppercase tracking-wider opacity-80"
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/");
                  }}
                  className="hover:underline"
                >
                  Home
                </a>
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/projects");
                  }}
                  className="hover:underline"
                >
                  Projects
                </a>
                <a
                  href="/experience"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/experience");
                  }}
                  className="hover:underline"
                >
                  Experience
                </a>
                <a
                  href="/resume"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/resume");
                  }}
                  className="hover:underline"
                >
                  Resume
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="hover:underline"
                >
                  Contact
                </a>
              </div>
            )}

            <p style={{ fontFamily: "var(--font-mono)" }} className="text-xs sm:text-sm opacity-60">
              {PROFILE.name} · {PROFILE.title} · {PROFILE.location} ·{" "}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--neo-accent)", textDecoration: "none" }}
                className="hover:underline"
              >
                GitHub (@{PROFILE.githubUsername})
              </a>
            </p>
          </m.footer>
        </m.div>
      </div>
    </section>
  );
}
