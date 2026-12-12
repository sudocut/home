import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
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
 * /work — the channels and experiments the lab runs, one line each.
 *
 * Shell: the old /pricing tier table (.sc-tablewrap). The entries are data read
 * off `work.entries` in messages/, so adding one is a copy change in both
 * catalogues and nothing else.
 *
 * WHAT MAY BE LISTED — founder ruling, 2026-12-12: no names of people,
 * channels, clients or partners, only the kind of channel or format; and each
 * finding must be a fact this site has already published. Where there is no
 * such finding, the entry is left out rather than written. Both entries today
 * come from the old /about page. If the list is ever empty, this page and the
 * home page's "Latest work" must say plainly that nothing is published yet.
 *
 * NO cobalt.
 */
export default async function WorkPage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("work");
  const messages = (await getMessages({ locale })) as unknown as {
    work: { entries: WorkEntry[] };
  };
  const entries = messages.work.entries;

  return (
    <div className="sc-wrap">
      <section className="sc-page-head">
        <p className="sc-kicker">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p className="sc-lede">{t("lede")}</p>
      </section>

      <section aria-label={t("tableLabel")} className="sc-block">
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
