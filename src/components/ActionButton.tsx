import type { ReactNode } from "react";

export type ActionButtonProps = {
  /**
   * Already resolved. For an internal route pass getPathname({href, locale})
   * from @/i18n/navigation so the locale prefix survives; for anything else
   * pass the full URL or a mailto:.
   */
  href: string;
  children: ReactNode;
};

/**
 * THE action. Cobalt lives here and nowhere else.
 *
 * soul.md: "One point of color marks the required action; everything else stays
 * monochrome." · "Every flow ends in one button." BRAND-KIT §4 makes it
 * concrete: cobalt appears AT MOST ONCE per view, and a second cobalt object is
 * a bug rather than a style choice.
 *
 * So: one ActionButton per page. If a page needs a second link, it is a plain
 * monochrome link — not another one of these. The header logo is single-ink for
 * the same reason (see Logo).
 *
 * Styling lives in .sc-btn in app/globals.css: radius var(--sc-radius) = 0, and
 * the hard 6px/9px zero-blur offset shadow with the paired lift, which is the
 * house signature (BRAND-KIT §7). Never a blurred shadow.
 *
 * Used again since the lab reorganisation (founder decision, 2026-12): the home hero's
 * link into /research and the /api page's "create an API key" are the only two,
 * one per page. External targets (the web app's Account page) open in the same
 * tab on purpose — it is the next step of the same task, not a side trip.
 */
export function ActionButton({ href, children }: ActionButtonProps) {
  return (
    <a className="sc-btn" href={href}>
      {children}
    </a>
  );
}
