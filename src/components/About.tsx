"use client";

import { useId, useRef, useState } from "react";
import { about, cards, site, type Card, type CardId } from "@/lib/site";

const CARD_WIDTH = 340;

type Open = { id: CardId; x: number; y: number } | null;

export function About() {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Open>(null);
  const tipId = useId();

  function show(id: CardId, el: HTMLElement) {
    const container = box.current;
    if (!container) return;
    const bounds = container.getBoundingClientRect();
    // A name can wrap onto two lines; anchor the card under its last line.
    const lines = el.getClientRects();
    const anchor = lines[lines.length - 1] ?? el.getBoundingClientRect();
    const width = Math.min(CARD_WIDTH, bounds.width);
    const x = Math.max(0, Math.min(anchor.left - bounds.left, bounds.width - width));
    const y = anchor.bottom - bounds.top + 12;
    setOpen({ id, x, y });
  }

  const hide = () => setOpen(null);
  const card: Card | null = open ? cards[open.id] : null;

  return (
    <div ref={box} className="about relative" data-dim={open ? "" : undefined}>
      <h1 className="mb-10 font-serif text-[clamp(2.5rem,6vw,4rem)] leading-[1.02] font-normal tracking-[-0.02em]">
        {site.name}
      </h1>

      <div className="prose-body flex flex-col gap-8 text-[clamp(1.375rem,2.9vw,1.875rem)] leading-[1.5]">
        {about.map((paragraph, i) => (
          <p key={i}>
            {paragraph.map((segment, j) =>
              typeof segment === "string" ? (
                segment
              ) : (
                <a
                  key={j}
                  href={cards[segment.ref].href}
                  className="lk"
                  data-on={open?.id === segment.ref ? "" : undefined}
                  aria-describedby={open?.id === segment.ref ? tipId : undefined}
                  onMouseEnter={(e) => show(segment.ref, e.currentTarget)}
                  onMouseLeave={hide}
                  onFocus={(e) => show(segment.ref, e.currentTarget)}
                  onBlur={hide}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") hide();
                  }}
                >
                  {segment.text}
                </a>
              ),
            )}
          </p>
        ))}
      </div>

      {open && card ? (
        <div
          role="tooltip"
          id={tipId}
          className="card"
          style={{ left: open.x, top: open.y, width: CARD_WIDTH }}
        >
          <p className="flex items-baseline justify-between gap-3">
            <strong className="text-lg font-semibold text-amber">{card.title}</strong>
            <span className="text-[13px] whitespace-nowrap text-muted">{card.when}</span>
          </p>
          <p className="text-muted">{card.role}</p>
          {card.line ? <p>{card.line}</p> : null}
          {card.stack ? (
            <p className="text-[13px] text-muted">{card.stack}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
