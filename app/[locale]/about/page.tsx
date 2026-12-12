import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type LocaleParams = { locale: string };

const HISTORY = ["one", "two", "three"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: meta("titleTemplate", { page: t("about") }) };
}

/**
 * /about — the lab, and how the company got from a product to it.
 *
 * Shell: the r4 winner's (kimi-k3-a) numbered list and proof card, reused per
 * the founders' reorganisation decision. The three beliefs it used to carry argued for the editing product;
 * they are replaced by the history, which is fact. The proof figure moved to
 * /research, under the track it was measured in.
 *
 * There is no "why a research lab" block: that reason is the founders' to
 * write, and they chose (2026-12-12) to leave it out rather than have one
 * written for them.
 *
 * NO cobalt on this page. The link at the foot is an underlined mono link.
 */
export default async function AboutPage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <div className="sc-wrap">
      <section className="sc-page-head">
        <p className="sc-kicker">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p className="sc-lede">{t("lede")}</p>
      </section>

      <section aria-label={t("historyLabel")} className="sc-numbered">
        {HISTORY.map((step) => (
          <div className="sc-numbered-item" key={step}>
            <p className="sc-numbered-no">{t(`history.${step}.no`)}</p>
            <div>
              <p className="sc-label">{t(`history.${step}.when`)}</p>
              <h2>{t(`history.${step}.title`)}</h2>
              <p>{t(`history.${step}.copy`)}</p>
            </div>
          </div>
        ))}
      </section>

      <p className="sc-more">
        <Link href="/research">{t("more")}</Link>
      </p>
    </div>
  );
}
