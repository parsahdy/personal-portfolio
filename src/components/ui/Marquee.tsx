"use client";

import { Fragment, useState } from "react";
import { Asterisk } from "@/components/ui/Asterisk";

const focusAreas = [
  "LLM Systems",
  "RAG",
  "AI Agents",
  "Fine-Tuning",
  "Backend Reliability",
  "Data Science",
  "Python",
  "FastAPI",
] as const;

export function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Areas of focus" className="mt-0">
      <div className="marquee" data-paused={paused}>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {focusAreas.map((word, index) => (
                <Fragment key={`${group}-${word}`}>
                  <span
                    className={`marquee-word ${
                      index % 2 === 1 ? "marquee-word--outline" : "text-bone"
                    }`}
                  >
                    {word}
                  </span>
                  <Asterisk className="size-4 shrink-0 text-accent" />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="shell flex items-center justify-between gap-4 py-3">
        <p className="label-sm text-muted">Focus areas</p>
        <button
          type="button"
          className="label-sm text-muted transition-colors hover:text-accent"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Play" : "Pause"} scrolling text
        </button>
      </div>

      <ul className="sr-only">
        {focusAreas.map((word) => (
          <li key={word}>{word}</li>
        ))}
      </ul>
    </section>
  );
}
