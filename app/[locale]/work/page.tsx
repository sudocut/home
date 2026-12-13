import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { compact, PARTNERS, SHOWCASE } from "@/content/showcase";
import type { WorkEntry } from "@/content/tracks";

type LocaleParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: meta("titleTemplate", { page: t("work") }) };
}

/**
 * /work — the channels the lab runs, the channels its editing line works on,
 * and what it has learned. The home page's bands, as tables.
 *
 * Naming channels: founder decision 2026-12-13, which replaces the 2026-12-12
 * "no names" ruling. People are still not named here beyond the team page.
 *
 * Numbers come from src/content/showcase.json (tools/snapshot-channels.mjs) and
 * each table prints when they were taken. Partner rows are each channel's own
 * totals and the table says so: they are not views of our edits.
 *
 * Findings stay the rule they were: each must be a fact this site has already
 * published (`work.entries` in messages/).
 *
 * Shell: the old /pricing .sc-block + .sc-tablewrap. NO cobalt.
 */
export default async function WorkPage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("work");
  const s = await getTranslations("showcase");
  const messages = (await getMessages({ locale })) as unknown as {
    work: { entries: WorkEntry[] };
  };
  const entries = messages.work.entries;
  const n = (value: number) => compact(locale, value);
  const full = (value: number) => new Intl.NumberFormat(locale).format(value);
  const { own, takenAt } = SHOWCASE;

  return (
    <div className="sc-wrap">
      <section className="sc-page-head">
        <p className="sc-kicker">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p className="sc-lede">{t("lede")}</p>
      </section>

      <section aria-labelledby="work-own" className="sc-block">
        <header className="sc-block-head">
          <h2 id="work-own">{t("own.title")}</h2>
          <span className="sc-when">{t("own.when", { asOf: `${own.asOf} ${own.tz}` })}</span>
        </header>
        <div className="sc-block-body">
          <div className="sc-tablewrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("own.columns.name")}</th>
                  <th scope="col">{t("own.columns.lang")}</th>
                  <th scope="col">{t("own.columns.platforms")}</th>
                  <th scope="col">{t("own.columns.followers")}</th>
                  <th scope="col">{t("own.columns.views")}</th>
                </tr>
              </thead>
              <tbody>
                {own.brands.map((brand) => (
                  <tr key={brand.slug}>
                    <td>
                      <a href={brand.url} rel="noopener noreferrer" target="_blank">
                        {brand.name}
                      </a>
                    </td>
                    <td>{s(`lang.${brand.lang}`)}</td>
                    <td>{brand.platforms.map((p) => t(`platform.${p}`)).join(" · ")}</td>
                    <td className="sc-price">{full(brand.followers)}</td>
                    <td className="sc-price">{full(brand.views30)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="work-partners" className="sc-block">
        <header className="sc-block-head">
          <h2 id="work-partners">{t("partners.title")}</h2>
          <span className="sc-when">{t("partners.when", { date: takenAt })}</span>
        </header>
        <div className="sc-block-body">
          <div className="sc-tablewrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("partners.columns.name")}</th>
                  <th scope="col">{t("partners.columns.subscribers")}</th>
                  <th scope="col">{t("partners.columns.views")}</th>
                  <th scope="col">{t("partners.columns.videos")}</th>
                </tr>
              </thead>
              <tbody>
                {PARTNERS.map((partner) => (
                  <tr key={partner.handle}>
                    <td>
                      <a
                        href={`https://www.youtube.com/@${partner.handle}`}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {partner.name}
                      </a>
                    </td>
                    <td className="sc-price">{n(partner.subscribers ?? 0)}</td>
                    <td className="sc-price">{full(partner.views ?? 0)}</td>
                    <td className="sc-price">{full(partner.videos ?? 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sc-caveat sc-caveat--mono">{t("partners.note")}</p>
        </div>
      </section>

      <section aria-labelledby="work-findings" className="sc-block">
        <header className="sc-block-head">
          <h2 id="work-findings">{t("findings.title")}</h2>
        </header>
        <div className="sc-block-body">
          <div className="sc-tablewrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("columns.track")}</th>
                  <th scope="col">{t("columns.name")}</th>
                  <th scope="col">{t("columns.finding")}</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.name}>
                    <td>{entry.track}</td>
                    <td>{entry.name}</td>
                    <td>{entry.finding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <p className="sc-foot-note">{t("footNote")}</p>
    </div>
  );
}
