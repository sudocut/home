import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ActionButton } from "@/components/ActionButton";
import { Marquee, type MarqueeItem } from "@/components/Marquee";
import { ScreenStage } from "@/components/ScreenStage";
import { combinedSubscribers, compact, PARTNERS, SHOWCASE } from "@/content/showcase";
import { TRACKS } from "@/content/tracks";
import { getPathname, Link } from "@/i18n/navigation";

type LocaleParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  return { title: meta("title"), description: meta("description") };
}

/** Opens off-site in a new tab; the repeated marquee copies are not focusable. */
function external(href: string, hidden: boolean) {
  return {
    href,
    rel: "noopener noreferrer",
    target: "_blank",
    ...(hidden ? { tabIndex: -1 } : {}),
  };
}

/**
 * Front page — the lab, and proof that its videos work.
 *
 * Founder brief, 2026-12-13: lead with our best numbers, show the channels and
 * videos in horizontally auto-scrolling bands, include the channels our editing
 * line works on, and drop the "the API is open" section and the YouTube
 * integration band. The bands are D8's marquee, widened to three by D13.
 *
 *   hero        r7 DRIFT, unchanged: the founders' line and mission
 *   numbers     our own channels only (SHOWCASE.own), with the date taken
 *   bands       our channels · recent uploads · partner channels
 *   tracks      .sc-numbered, the three research tracks
 *
 * HONESTY. The numbers band is ours alone. Partner channels show their own
 * subscriber counts; their views are never summed into a figure of ours. Every
 * band says where its numbers came from and when — src/content/showcase.ts.
 *
 * THE ONE COBALT OBJECT is the hero's ActionButton. Tiles are ink on paper; their
 * pictures are the D13 media-pixel exception.
 */
export default async function HomePage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const s = await getTranslations("showcase");
  const tracks = await getTranslations("tracks");
  const n = (value: number) => compact(locale, value);
  const { own, videos, takenAt } = SHOWCASE;
  const growth = (own.followersTo.followers / own.followersFrom.followers).toFixed(1);

  const stats = [
    { key: "views", value: n(own.views30), note: `${own.viewsFrom} – ${own.viewsTo}` },
    {
      key: "followers",
      value: n(own.followersTo.followers),
      note: s("stats.followersNote", { times: growth, from: own.followersFrom.date }),
    },
    { key: "bestDay", value: n(own.bestDay.views), note: own.bestDay.date },
    {
      key: "languages",
      value: String(own.languages.length),
      note: own.languages.map((l) => s(`lang.${l}`)).join(" · "),
    },
  ];

  const ownItems: MarqueeItem[] = own.brands.map((brand) => ({
    key: brand.slug,
    render: (hidden) => (
      <a className="sc-tick" {...external(brand.url, hidden)}>
        <span className="sc-tick-art sc-tick-profile">
          {/* biome-ignore lint/performance/noImgElement: a fixed 256px local webp; no resizing pipeline needed. */}
          <img
            alt=""
            className="sc-tick-avatar"
            decoding="async"
            height={256}
            loading="lazy"
            src={`/showcase/brands/${brand.slug}.webp`}
            width={256}
          />
        </span>
        <span className="sc-tick-name">{brand.name}</span>
        <span className="sc-tick-handle">
          {s(`lang.${brand.lang}`)} · {s("own.views", { n: n(brand.views30) })}
        </span>
      </a>
    ),
  }));

  const videoItems: MarqueeItem[] = videos.map((video) => ({
    key: video.id,
    render: (hidden) => (
      <a className="sc-vid" {...external(`https://www.youtube.com/watch?v=${video.id}`, hidden)}>
        {/* biome-ignore lint/performance/noImgElement: a fixed 560x315 local webp copied by tools/snapshot-channels.mjs. */}
        <img
          alt=""
          className="sc-vid-thumb"
          decoding="async"
          height={315}
          loading="lazy"
          src={`/showcase/videos/${video.id}.webp`}
          width={560}
        />
        <span className="sc-vid-title">{video.title}</span>
        <span className="sc-vid-meta">
          <span className="sc-numeric">{s("videos.views", { n: n(video.views) })}</span> ·{" "}
          {video.channelName}
        </span>
      </a>
    ),
  }));

  const partnerItems: MarqueeItem[] = PARTNERS.map((partner) => ({
    key: partner.handle,
    render: (hidden) => (
      <a className="sc-tick" {...external(`https://www.youtube.com/@${partner.handle}`, hidden)}>
        {partner.art ? (
          <span className="sc-tick-art sc-tick-profile">
            {/* biome-ignore lint/performance/noImgElement: cleared same-origin profile art, see channels.ts. */}
            <img
              alt=""
              className="sc-tick-avatar"
              decoding="async"
              height={256}
              loading="lazy"
              src={partner.art}
              width={256}
            />
          </span>
        ) : (
          // No cleared profile image: a monogram in ink, never a guessed picture.
          <span aria-hidden="true" className="sc-tick-art sc-tick-mono">
            {Array.from(partner.name ?? partner.handle)[0]}
          </span>
        )}
        <span className="sc-tick-name">{partner.name}</span>
        <span className="sc-tick-handle">
          {s("partners.subscribers", { n: n(partner.subscribers ?? 0) })}
        </span>
      </a>
    ),
  }));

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
              <ActionButton href={getPathname({ href: "/work", locale })}>{t("cta")}</ActionButton>
            </div>
          </div>
        </div>
      </ScreenStage>

      <section aria-labelledby="home-numbers" className="sc-wrap sc-showcase">
        <p className="sc-deliverable-label">{s("label")}</p>
        <h2 className="sc-deliverable-head" id="home-numbers">
          {s("title")}
        </h2>
        <dl className="sc-stats">
          {stats.map((stat) => (
            <div className="sc-stat" key={stat.key}>
              <dt className="sc-stat-l">{s(`stats.${stat.key}`)}</dt>
              <dd className="sc-stat-v">{stat.value}</dd>
              <dd className="sc-stat-n">{stat.note}</dd>
            </div>
          ))}
        </dl>
        <p className="sc-stat-source">{s("source", { asOf: `${own.asOf} ${own.tz}` })}</p>
      </section>

      <Marquee
        count={s("own.count", {
          brands: own.brandCount,
          channels: own.channelCount,
          languages: own.languages.length,
        })}
        items={ownItems}
        label={s("own.label")}
        note={s("own.note")}
      />

      <Marquee
        count={s("videos.count", { n: n(videos[0]?.views ?? 0) })}
        items={videoItems}
        label={s("videos.label")}
        note={s("videos.note", { date: takenAt })}
        secondsPerItem={10}
        variant="video"
      />

      <Marquee
        count={s("partners.count", {
          channels: PARTNERS.length,
          subscribers: n(combinedSubscribers),
        })}
        items={partnerItems}
        label={s("partners.label")}
        note={s("partners.note", { date: takenAt })}
      />

      <div className="sc-wrap">
        <section aria-label={t("tracksLabel")} className="sc-numbered sc-tracks">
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
    </>
  );
}
