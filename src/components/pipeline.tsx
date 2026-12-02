"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { INTRO_SESSION_KEY, pipelineCommand, pipelineSteps } from "@/lib/pipeline";

/*
 * The deploy-log intro.
 *
 * Progressive enhancement:
 * - The server renders the finished log. With JS off, that is what you get.
 * - An inline script (see introScript) sets <html data-intro="pending"> before
 *   first paint if the intro should play: motion allowed and not yet played
 *   this session. CSS hides the [data-reveal] parts while that attribute exists.
 * - This component picks that up on mount, plays, then removes the attribute.
 *
 * Timing: ~0.4s typing + 4 × ~0.6s steps + 0.4s fade ≈ 3.3s.
 */

const TYPE_MS = 18;
const START_DELAY_MS = 120;
const STEP_MS = 520;
const STEP_GAP_MS = 90;

type Frame = { typed: number; started: number; done: number };
const FINAL: Frame = { typed: pipelineCommand.length, started: pipelineSteps.length, done: pipelineSteps.length };

/** Runs before paint, before hydration. Keep it tiny and dependency-free. */
export const introScript = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(sessionStorage.getItem("${INTRO_SESSION_KEY}"))return;sessionStorage.setItem("${INTRO_SESSION_KEY}","1");d.setAttribute("data-intro","pending");setTimeout(function(){if(d.getAttribute("data-intro")==="pending")d.removeAttribute("data-intro")},4000)}catch(e){}})();`;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Pipeline() {
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState<Frame>(FINAL);
  const [canReplay, setCanReplay] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const finish = useCallback(() => {
    clearTimers();
    setFrame(FINAL);
    setPlaying(false);
    document.documentElement.removeAttribute("data-intro");
  }, []);

  const play = useCallback(() => {
    clearTimers();
    document.documentElement.setAttribute("data-intro", "running");
    setFrame({ typed: 0, started: 0, done: 0 });
    setPlaying(true);

    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

    let t = START_DELAY_MS;
    for (let i = 1; i <= pipelineCommand.length; i++) {
      at(t, () => setFrame((f) => ({ ...f, typed: i })));
      t += TYPE_MS;
    }
    t += 140;
    pipelineSteps.forEach((_, i) => {
      at(t, () => setFrame((f) => ({ ...f, started: i + 1 })));
      at(t + STEP_MS, () => setFrame((f) => ({ ...f, done: i + 1 })));
      t += STEP_MS + STEP_GAP_MS;
    });
    at(t, finish);
  }, [finish]);

  // Decided once per mounted instance (a ref survives StrictMode's dev remount).
  const autoplay = useRef<boolean | null>(null);

  // Decide on mount, before paint, whether to play.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = prefersReducedMotion();

    if (autoplay.current === null) {
      let shouldPlay = root.getAttribute("data-intro") === "pending";
      // Client-side navigation to "/" doesn't run the inline script, so check here too.
      if (!shouldPlay && !reduced) {
        try {
          if (!sessionStorage.getItem(INTRO_SESSION_KEY)) {
            sessionStorage.setItem(INTRO_SESSION_KEY, "1");
            shouldPlay = true;
          }
        } catch {
          // Storage blocked: just show the final state.
        }
      }
      autoplay.current = shouldPlay;
    }

    // Syncing with browser-only state that the server can't know about.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanReplay(!reduced);
    if (autoplay.current) play();
    else root.removeAttribute("data-intro");

    return () => {
      clearTimers();
      root.removeAttribute("data-intro");
    };
  }, [play]);

  // Any key or click skips to the end.
  useEffect(() => {
    if (!playing) return;
    const skip = () => finish();
    // Attach on the next task so the click that started a replay doesn't also skip it.
    const id = window.setTimeout(() => {
      window.addEventListener("keydown", skip);
      window.addEventListener("pointerdown", skip);
    }, 0);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [playing, finish]);

  const show = (visible: boolean) => (playing ? { opacity: visible ? 1 : 0 } : undefined);

  return (
    <section
      aria-label="Deploy log"
      className="overflow-hidden rounded-lg border border-border bg-surface/85 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]"
    >
      <div className="flex h-10 items-center justify-between gap-3 border-b border-border px-4 font-mono text-xs text-muted">
        <span>
          pipeline <span className="text-border">·</span> main
        </span>
        {playing ? (
          <span className="text-muted">press any key to skip</span>
        ) : canReplay ? (
          <button
            type="button"
            onClick={play}
            className="rounded px-1.5 py-1 text-muted transition-colors hover:text-accent"
          >
            ↻ redeploy
          </button>
        ) : null}
      </div>

      <div className="space-y-2 p-4 font-mono text-[13px] leading-relaxed sm:p-5 sm:text-sm">
        <p className="whitespace-pre-wrap">
          <span className="text-accent">$ </span>
          <span data-reveal="" style={show(frame.typed > 0)}>
            {playing ? pipelineCommand.slice(0, frame.typed) : pipelineCommand}
          </span>
          {playing && frame.started === 0 ? <span aria-hidden="true" className="caret" /> : null}
        </p>

        <ol className="space-y-2">
          {pipelineSteps.map((step, i) => {
            const started = frame.started > i;
            const done = frame.done > i;
            const live = i === pipelineSteps.length - 1;
            return (
              <li key={step.stage} data-reveal="" style={show(started)} className="flex gap-x-3">
                <span aria-hidden="true" className="text-accent-2">
                  ▸
                </span>
                <span className="w-[7ch] shrink-0 text-text">{step.stage}</span>
                <span className="min-w-0 text-muted">{step.text}</span>
                <span
                  aria-hidden="true"
                  className={`mb-[0.45em] min-w-4 flex-1 self-end border-b border-dotted border-border ${
                    playing && started && !done ? "leader-run" : ""
                  }`}
                />
                <span
                  className={`shrink-0 self-end ${done ? (live ? "font-semibold text-accent" : "text-accent") : "text-muted"}`}
                >
                  {done ? step.status : "…"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
