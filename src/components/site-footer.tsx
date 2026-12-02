import { cacheLife } from "next/cache";
import { siteConfig } from "@config";

async function buildYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await buildYear();
  return (
    <footer className="mt-24 border-t border-border/60 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-read flex-col gap-2 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <a href={siteConfig.repoUrl} className="hover:text-text">
          source → github
        </a>
        <p>built in {siteConfig.location.toLowerCase()}</p>
        <p>
          © {year} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
