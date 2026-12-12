import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ActionButton } from "@/components/ActionButton";
import { ScreenStage } from "@/components/ScreenStage";
import { YouTubeConnect } from "@/components/YouTubeConnect";
import { TRACKS, type WorkEntry } from "@/content/tracks";
import { getPathname, Link } from "@/i18n/navigation";

type LocaleParams = { locale: string };

/** How many /work entries the front page previews. */
const LATEST_WORK = 3;

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  return { title: meta("title"), description: meta("description") };
}

/**
 * Front page — the lab (founder decision, 2026-12-11).
 *
 * NOT A DESIGN ROUND. The founders decided the site's reorganisation from a product
 * site into a lab site as a founder decision that reuses the existing page
 * shells and tokens. So every block below is a shell that already shipped:
 *
 *   hero        r7 DRIFT — ScreenStage + plate, unchanged (the `dithering`
 *               screen and its reasoning are documented in ScreenStage.tsx)
 *   tracks      .sc-numbered, the /about beliefs and /team rules list
 *   API, work   .sc-deliverable, the band the product page ended on
 *   YouTube     YouTubeConnect, still last — see below
 *
 * What went: the upload-to-publish workflow strip, the creator-management
 * application and its cobalt button, the 7-channel trust band, and the
 * deliverable section. They described the product.
 *
 * THE ONE COBALT OBJECT on this page is the hero's ActionButton into /research.
 * The track links, the API link and the work link are monochrome text links.
 *
 * YOUTUBE STAYS LAST. The YouTube API Services audit needs a homepage
 * screenshot with YouTube branding and the privacy link in one frame (see
 * YouTubeConnect.tsx). The YouTube connection survives the closure — it lives
 * in Account at www.sudo-cut.com and is used over the API — so the band stays,
 * with its copy rewritten for the API, directly above the footer.
 */
export default async function HomePage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tracks = await getTranslations("tracks");
  const closure = await getTranslations("closure");
  const messages = (await getMessages({ locale })) as unknown as {
    work: { entries: WorkEntry[] };
  };
  const latest = messages.work.entries.slice(0, LATEST_WORK);

  return (
    <>
      <ScreenStage screen={{ shader: "dithering", shape: 1, px: 3, scale: 0.55 }}>
        <div className="sc-plate">
          <p className="sc-kicker">{t("kicker")}</p>
          {/* The public line and the mission, verbatim. The founders supplied
              them in English only and asked that the ko page show them
              untranslated, so the copy declares its own language. */}
          <h1 className="sc-plate-head" lang={t("statementLang")}>
            {t("title")}
          </h1>
          <p className="sc-qualifier" lang={t("statementLang")}>
            {t("qualifier")}
          </p>
          {/* The one cobalt object on this page. */}
          <div className="sc-wait">
            <div className="sc-wait-row">
              <ActionButton href={getPathname({ href: "/research", locale })}>
                {t("cta")}
              </ActionButton>
            </div>
          </div>
        </div>
      </ScreenStage>

      <div className="sc-wrap">
        <section aria-label={t("tracksLabel")} className="sc-numbered">
          {TRACKS.map((track) => (
            <div className="sc-numbered-item" key={track}>
              <p className="sc-numbered-no">{tracks(`${track}.no`)}</p>
              <div>
                <h2>{tracks(`${track}.title`)}</h2>
                <p>{tracks(`${track}.studies`)}</p>
                <p>
                  <Link href={{ pathname: "/research", hash: track }}>{t("trackLink")}</Link>
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>

      <section className="sc-wrap sc-deliverable" aria-labelledby="home-api">
        <p className="sc-deliverable-label">{t("api.label")}</p>
        <h2 className="sc-deliverable-head" id="home-api">
          {t("api.title")}
        </h2>
        <p className="sc-deliverable-body">{t("api.body")}</p>
        <p className="sc-deliverable-body">{closure("notice")}</p>
        <p className="sc-deliverable-body">
          <Link href="/api">{t("api.link")}</Link>
        </p>
      </section>

      <section className="sc-wrap sc-deliverable" aria-labelledby="home-work">
        <p className="sc-deliverable-label" id="home-work">
          {t("work.label")}
        </p>
        <ul className="sc-rows">
          {latest.map((entry) => (
            <li key={entry.name}>
              <span className="sc-k">{entry.track}</span>
              <span>
                {entry.name}
                <span className="sc-sub">{entry.finding}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="sc-deliverable-body">
          <Link href="/work">{t("work.link")}</Link>
        </p>
      </section>

      {/* Last band before the footer, and that adjacency is the point — see the
          header of YouTubeConnect.tsx. Constitution D12. */}
      <YouTubeConnect />
    </>
  );
}
