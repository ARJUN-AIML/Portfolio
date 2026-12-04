export const SITE_URL = "https://arjun.dev";

export type AppRoute = "/" | "/projects" | "/experience" | "/resume" | "/contact" | "/404";

export interface RouteMeta {
  route: AppRoute;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  breadcrumbName: string;
}

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  "/": {
    route: "/",
    title: "Arjun S — AI Engineer | arjun.dev",
    description:
      "Portfolio of Arjun S, AI Engineer specializing in RAG assistants, OpenVINO edge computer vision, and full-stack React, FastAPI, and Spring Boot web platforms.",
    canonical: `${SITE_URL}/`,
    robots: "index, follow",
    breadcrumbName: "Home",
  },
  "/projects": {
    route: "/projects",
    title: "Projects — Arjun S | AI Engineer",
    description:
      "Explore AI engineering and full-stack projects by Arjun S: YOLO-Vision-X, AnswerFlow, Medical Chat-Bot with LangChain, SCE Student Portal, RCMS, and Ascend.",
    canonical: `${SITE_URL}/projects`,
    robots: "index, follow",
    breadcrumbName: "Projects",
  },
  "/experience": {
    route: "/experience",
    title: "Experience & Education — Arjun S | arjun.dev",
    description:
      "Internships at Shyvora Technologies, Retech Solutions, and Rackzon Tech alongside B.E. CSE (AI & ML) education, certifications, and 250+ LeetCode achievements.",
    canonical: `${SITE_URL}/experience`,
    robots: "index, follow",
    breadcrumbName: "Experience",
  },
  "/resume": {
    route: "/resume",
    title: "Resume — Arjun S | AI Engineer",
    description:
      "Read-only resume view and DOCX/PDF download for Arjun S, AI Engineer specializing in RAG systems, OpenVINO edge vision, and full-stack platforms.",
    canonical: `${SITE_URL}/resume`,
    robots: "index, follow",
    breadcrumbName: "Resume",
  },
  "/contact": {
    route: "/contact",
    title: "Contact — Arjun S | arjun.dev",
    description:
      "Get in touch with Arjun S (arjunselvaraj0107@gmail.com, +91 6382658949) for AI engineering internships, RAG/CV builds, and full-stack collaborations.",
    canonical: `${SITE_URL}/contact`,
    robots: "index, follow",
    breadcrumbName: "Contact",
  },
  "/404": {
    route: "/404",
    title: "404 — Page Not Found | Arjun S",
    description:
      "The requested page could not be found on Arjun S's AI Engineer portfolio (arjun.dev).",
    canonical: `${SITE_URL}/404`,
    robots: "noindex, follow",
    breadcrumbName: "404",
  },
};

export function resolveRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "/";
  if (clean === "/projects") return "/projects";
  if (clean === "/experience") return "/experience";
  if (clean === "/resume") return "/resume";
  if (clean === "/contact") return "/contact";
  return "/404";
}

function setMetaTag(selector: string, attrName: string, attrVal: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applyRouteSeo(route: AppRoute) {
  const meta = ROUTE_META[route];
  document.title = meta.title;

  setMetaTag('meta[name="description"]', "name", "description", meta.description);
  setMetaTag('meta[name="robots"]', "name", "robots", meta.robots);
  setMetaTag('meta[property="og:title"]', "property", "og:title", meta.title);
  setMetaTag('meta[property="og:description"]', "property", "og:description", meta.description);
  setMetaTag('meta[property="og:url"]', "property", "og:url", meta.canonical);
  setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
  setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", meta.canonical);
}
