import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import type { AppRoute } from "../lib/seo";

const navItems = [
  { id: "about", label: "About", route: "/" as AppRoute },
  { id: "projects", label: "Projects", route: "/projects" as AppRoute },
  { id: "skills", label: "Skills", route: "/" as AppRoute },
  { id: "resume", label: "Resume", route: "/resume" as AppRoute },
  { id: "contact", label: "Contact", route: "/contact" as AppRoute },
];

export function Navbar({
  currentRoute,
  onNavigate,
}: {
  currentRoute: AppRoute;
  onNavigate: (path: string, sectionId?: string) => void;
}) {
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll-spy on "/" so scrolling down underlines Projects / Skills / Contact smoothly
  useEffect(() => {
    if (currentRoute !== "/") return;

    let rafId = 0;
    const sectionOrder = ["about", "projects", "skills", "contact"] as const;

    const updateActiveFromScroll = () => {
      rafId = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 80) {
        setActiveSection("contact");
        return;
      }

      const triggerY = window.scrollY + 180;
      let current: string = "about";
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [currentRoute]);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "resume") {
      onNavigate("/resume");
      return;
    }
    setActiveSection(id);
    if (currentRoute !== "/") {
      onNavigate("/", id);
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }, 60);
  };

  return (
    <m.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      aria-label="Primary"
      className="no-print fixed top-0 left-0 right-0 z-50 border-b-[3px] transition-colors duration-200"
      style={{
        backgroundColor: "var(--neo-bg)",
        borderColor: "var(--neo-border)",
        color: "var(--neo-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (currentRoute !== "/") {
                onNavigate("/");
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            style={{ fontFamily: "var(--font-mono)", position: "relative" }}
            className="nav-link font-bold text-xl group"
          >
            arjun.dev
            <span
              className="absolute bottom-0 left-0 h-[2.5px] w-0 group-hover:w-full transition-all duration-300 ease-out"
              style={{ backgroundColor: "var(--neo-accent)" }}
            />
          </a>

          <div className="hidden md:flex gap-6 lg:gap-8">
            {navItems.map((item) => {
              const isActive =
                (item.id === "resume" && currentRoute === "/resume") ||
                (currentRoute === "/" && activeSection === item.id) ||
                (currentRoute !== "/" && item.id !== "resume" && currentRoute === item.route);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="nav-link relative text-sm uppercase tracking-wider group py-1"
                >
                  {item.label}
                  {isActive ? (
                    <m.div
                      layoutId="nav-active-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[3px]"
                      style={{ backgroundColor: "var(--neo-accent)" }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  ) : (
                    <span
                      className="absolute -bottom-1 left-0 h-[2.5px] w-0 group-hover:w-full transition-all duration-300 ease-out"
                      style={{ backgroundColor: "var(--neo-accent)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="md:hidden p-2 border-[2px] touch-manipulation"
            style={{ borderColor: "var(--neo-border)" }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t-[3px]"
            style={{
              borderColor: "var(--neo-border)",
              backgroundColor: "var(--neo-bg)",
            }}
          >
            <div className="flex flex-col px-4 py-4 gap-1">
              {navItems.map((item) => {
                const isActive =
                  (item.id === "resume" && currentRoute === "/resume") ||
                  (currentRoute === "/" && activeSection === item.id) ||
                  (currentRoute !== "/" && item.id !== "resume" && currentRoute === item.route);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    style={{
                      fontFamily: "var(--font-mono)",
                      borderColor: isActive ? "var(--neo-border)" : "transparent",
                      backgroundColor: isActive ? "var(--neo-accent)" : "transparent",
                      color: isActive ? "#1A1A1A" : "var(--neo-text)",
                    }}
                    className={`nav-link text-left py-3 px-4 text-sm uppercase tracking-wider border-[2px] transition-colors duration-200 touch-manipulation ${
                      isActive ? "font-bold" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.nav>
  );
}
