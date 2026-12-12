import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TRACKS } from "@/content/tracks";

type LocaleParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: meta("titleTemplate", { page: t("research") }) };
}

/**
 * /research — the lab's three research tracks, one block each.
 *
 * Shell: the old /pricing page's .sc-block + .sc-rows, and /about's proof card.
 * No new visual language (the founders' reorganisation reuses the existing shells and tokens).
 *
 * Each block answers three questions: what is studied (the founders' own track
 * definitions), where it already runs in the public API (checked against
 * api.sudo-cut.com/openapi.json on 2026-12-11), and what has been published.
 * Nothing has been published beyond the editing-time figure the site already
 * carried on /about, so the other tracks say "nothing published yet" rather
 * than fill the row with a guess. Honesty over polish.
 *
 * Anchors (#editing, #motion, #generation) are the home page's entry points.
 *
 * NO cobalt. There is no single required action on a page about research.
 */
export default async function ResearchPage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("research");
  const tracks = await getTranslations("tracks");

  return (
    <div className="sc-wrap">
      <section className="sc-page-head">
        <p className="sc-kicker">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p className="sc-lede">{t("lede")}</p>
      </section>

      {TRACKS.map((track) => (
        <section aria-labelledby={`track-${track}`} className="sc-block" id={track} key={track}>
          <header className="sc-block-head">
            <h2 id={`track-${track}`}>{tracks(`${track}.title`)}</h2>
            <span className="sc-when">{t("trackLabel", { no: tracks(`${track}.no`) })}</span>
          </header>
          <div className="sc-block-body">
            <ul className="sc-rows">
              <li>
                <span className="sc-k">{t("rows.studies")}</span>
                <span>{tracks(`${track}.studies`)}</span>
              </li>
              <li>
                <span className="sc-k">{t("rows.api")}</span>
                <span>{t(`${track}.api`)}</span>
              </li>
              <li>
                <span className="sc-k">{t("rows.results")}</span>
                <span>{t(`${track}.results`)}</span>
              </li>
            </ul>

            {/* The one published result, carried over from the old /about with
                its source label. It was measured with the product, so the
                tagline now says so. */}
            {track === "editing" ? (
              <aside aria-label={t("editing.proof.label")} className="sc-proof">
                <p className="sc-proof-ab">{t("editing.proof.mark")}</p>
                <p className="sc-proof-claim">{t("editing.proof.claim")}</p>
                <p className="sc-proof-detail">{t("editing.proof.detail")}</p>
                <p className="sc-proof-tagline">{t("editing.proof.tagline")}</p>
              </aside>
            ) : null}
          </div>
        </section>
      ))}

      <p className="sc-foot-note">{t("footNote")}</p>
    </div>
  );
}
