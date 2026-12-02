import { siteConfig } from "@config";

function display(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function Contact() {
  const rows = [
    { key: "book a call", href: siteConfig.calUrl, text: display(siteConfig.calUrl) },
    { key: "email", href: `mailto:${siteConfig.email}`, text: siteConfig.email },
    { key: "github", href: siteConfig.social.github, text: display(siteConfig.social.github) },
    { key: "linkedin", href: siteConfig.social.linkedin, text: display(siteConfig.social.linkedin) },
  ];

  return (
    <div>
      <p className="max-w-[38rem] leading-relaxed text-muted">
        Have a build, a migration, or a pile of integrations nobody wants to touch? The fastest way to reach me is to
        book a call.
      </p>
      <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 font-mono text-sm">
        {rows.map((row) => (
          <div key={row.key} className="contents">
            <dt className="text-muted">{row.key}</dt>
            <dd className="min-w-0 break-words">
              <a href={row.href} className="text-accent-2 hover:underline">
                → {row.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
