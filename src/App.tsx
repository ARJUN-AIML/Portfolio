import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { LightPullThemeSwitcher } from "./components/LightPullThemeSwitcher";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { GitHubContributions } from "./components/GitHubContributions";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { applyRouteSeo, resolveRoute, type AppRoute } from "./lib/seo";

const ResumeViewer = lazy(() =>
  import("./components/ResumeViewer").then((mod) => ({ default: mod.ResumeViewer }))
);
const NotFoundPage = lazy(() =>
  import("./components/NotFoundPage").then((mod) => ({ default: mod.NotFoundPage }))
);

function getInitialTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem("neo-folio-theme");
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
  } catch {}
  return "light";
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRoute(window.location.pathname));
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("neo-folio-theme", theme);
    } catch {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.style.scrollBehavior = "auto";
    }
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((path: string, sectionId?: string) => {
    const nextRoute = resolveRoute(path);
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(nextRoute);

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          }
        }, 80);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <div
          className="min-h-screen overflow-x-clip transition-colors duration-200"
          style={{
            fontFamily: "var(--font-display)",
            backgroundColor: "var(--neo-bg)",
            color: "var(--neo-text)",
          }}
        >
          <CustomCursor />
          <Navbar currentRoute={route} onNavigate={navigate} />
          <LightPullThemeSwitcher theme={theme} onToggle={toggleTheme} />

          <main>
            {route === "/" && (
              <>
                <Hero onNavigate={navigate} />
                <About />
                <GitHubContributions />
                <Experience />
                <Education />
                <Projects />
                <Skills />
                <Contact onNavigate={navigate} />
              </>
            )}

            {route === "/projects" && <Projects standalone onNavigate={navigate} />}

            {route === "/experience" && (
              <>
                <Experience standalone onNavigate={navigate} />
                <Education />
              </>
            )}

            {route === "/resume" && (
              <Suspense fallback={<div className="min-h-screen pt-28 px-4" />}>
                <ResumeViewer onNavigate={navigate} />
              </Suspense>
            )}

            {route === "/contact" && <Contact standalone onNavigate={navigate} />}

            {route === "/404" && (
              <Suspense fallback={<div className="min-h-screen pt-28 px-4" />}>
                <NotFoundPage onNavigate={navigate} />
              </Suspense>
            )}
          </main>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
