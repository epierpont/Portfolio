import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-read px-5 pt-20">
      <div className="rounded-lg border border-border bg-surface/80 p-5 font-mono text-sm">
        <p>
          <span className="text-accent">$ </span>curl -I this-page
        </p>
        <p className="mt-2 text-warn">✗ 404 not found</p>
      </div>
      <h1 className="mt-10 text-2xl font-semibold text-white">Nothing deployed here.</h1>
      <Link href="/" className="mt-4 inline-block font-mono text-sm text-accent-2 hover:underline">
        ← back to the home page
      </Link>
    </div>
  );
}
