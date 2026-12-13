import type { CSSProperties, ReactNode } from "react";

export type MarqueeItem = {
  key: string;
  /** `hidden` is true for the repeated copies: render them unfocusable. */
  render: (hidden: boolean) => ReactNode;
};

/**
 * A horizontally auto-scrolling band — constitution D8, widened by D13.
 *
 * Generalised from the original channel ticker (2026-08-18). The conditions D8
 * attached to "the band flows" are implemented here, so every band gets them:
 *
 *   1. The list is repeated for a seamless loop, and only the first run is
 *      semantic. The copies are `aria-hidden` and their links unfocusable, so a
 *      screen reader and a keyboard meet each item once.
 *   2. Stopped, it is still complete. The rail scrolls horizontally, so when
 *      prefers-reduced-motion kills the animation (globals.css) or hover pauses
 *      it, every item is still reachable.
 *   3. Hover and focus pause it. Every tile is a link.
 *
 * `variant` only changes the tile size (`.sc-trust--video` restates the width
 * the keyframes measure the loop with). Speed scales with the item count so a
 * long band does not race.
 */
export function Marquee({
  label,
  count,
  note,
  items,
  variant = "chip",
  secondsPerItem = 8,
}: {
  label: string;
  count?: string;
  note?: string;
  items: MarqueeItem[];
  variant?: "chip" | "video";
  secondsPerItem?: number;
}) {
  const cycles = [0, 1, 2, 3] as const;
  const trackStyle = {
    "--sc-tick-count": items.length,
    "--sc-tick-duration": `${items.length * secondsPerItem}s`,
  } as CSSProperties;

  return (
    <section
      aria-label={label}
      className={variant === "video" ? "sc-trust sc-trust--video" : "sc-trust"}
    >
      <p className="sc-trust-label">
        {label}
        {count ? <span className="sc-trust-count">{count}</span> : null}
      </p>

      <div className="sc-tick-rail">
        <ul className="sc-tick-track" style={trackStyle}>
          {cycles.flatMap((cycle) =>
            items.map((item) => (
              <li
                aria-hidden={cycle > 0 ? true : undefined}
                className="sc-tick-item"
                key={`${cycle}-${item.key}`}
              >
                {item.render(cycle > 0)}
              </li>
            )),
          )}
        </ul>
      </div>

      {note ? <p className="sc-trust-note">{note}</p> : null}
    </section>
  );
}
