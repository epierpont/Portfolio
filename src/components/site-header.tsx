import Link from "next/link";
import { siteConfig } from "@config";

const nav = [
  { href: "/#changelog", label: "changelog" },
  { href: "/#work", label: "work" },
  { href: "/notes", label: "notes" },
  { href: "/#contact", label: "contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-read items-center justify-between gap-4 px-5 font-mono text-sm">
        <Link href="/" className="group flex items-center gap-2 text-text">
          <span aria-hidden="true" className="text-accent">
            ●
          </span>
          <span className="hidden sm:inline">{siteConfig.domain}</span>
          <span className="sm:hidden">ep</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-4 sm:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
