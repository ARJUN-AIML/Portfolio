import type { MouseEvent } from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  onNavigate,
  dark = false,
}: {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  dark?: boolean;
}) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        style={{ fontFamily: "var(--font-mono)" }}
        className={`flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider ${
          dark ? "text-[#F5F0E8]/80" : "opacity-75"
        }`}
      >
        {items.map((item, idx) => (
          <li key={idx} className="inline-flex items-center gap-2">
            {idx > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <a
                href={item.href}
                onClick={(e) => handleClick(e, item.href!)}
                style={{ textDecorationColor: "var(--neo-accent)" }}
                className="underline underline-offset-4 transition-colors hover:opacity-100"
              >
                {item.label}
              </a>
            ) : (
              <span aria-current="page" className="font-bold">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
