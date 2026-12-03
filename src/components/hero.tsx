import { siteConfig } from "@config";
import { introScript, Pipeline } from "@/components/pipeline";
import { Portrait } from "@/components/portrait";
import { StatusBadge } from "@/components/status-badge";

const cta =
  "inline-flex items-center rounded-md border px-4 py-2.5 font-mono text-sm transition-colors focus-visible:outline-offset-2";

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="pt-12 sm:pt-20">
      {/* Must run before the log and hero are parsed, so there's no flash. */}
      <script dangerouslySetInnerHTML={{ __html: introScript }} />

      <Pipeline />

      <div className="mt-12 sm:mt-14">
        <div className="flex items-center gap-5 sm:gap-7">
          <Portrait />
          <div className="min-w-0">
            <div data-reveal="rise">
              <StatusBadge />
            </div>
            <h1
              id="hero-name"
              data-reveal="dim"
              className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              {siteConfig.name}
            </h1>
          </div>
        </div>
        <p data-reveal="dim" className="mt-4 max-w-[38rem] text-lg leading-relaxed text-text sm:text-xl">
          {siteConfig.tagline}
        </p>
        <p data-reveal="dim" className="mt-4 max-w-[38rem] leading-relaxed text-muted">
          {siteConfig.bio}
        </p>
        <div data-reveal="rise" className="mt-8 flex flex-wrap gap-3">
          <a href={siteConfig.calUrl} className={`${cta} border-accent bg-accent text-bg hover:bg-accent/90`}>
            [ book a call ]
          </a>
          <a href="#changelog" className={`${cta} border-border text-text hover:border-muted`}>
            [ view changelog ]
          </a>
        </div>
      </div>
    </section>
  );
}
