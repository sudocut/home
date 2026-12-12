import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type LocaleParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: meta("titleTemplate", { page: t("contact") }) };
}

/**
 * One address for everything: the research, the API, accounts, and — since the
 * web editor closed (2026-12) — the only way to get files back or have data
 * deleted. The note under the address says so, because there is no email
 * announcement and no download window: this page is where a former user looks.
 */
export default async function ContactPage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const email = t("email");

  return (
    <div className="sc-wrap">
      <section className="sc-page-head">
        <p className="sc-kicker">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p className="sc-lede">{t("lede")}</p>
      </section>

      <div className="sc-numbered">
        <div className="sc-numbered-item">
          <p className="sc-label">{t("emailLabel")}</p>
          <div>
            <p className="sc-proof-claim">
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <p className="sc-wait-note">{t("note")}</p>
          </div>
        </div>
      </div>

      <p className="sc-more">
        <Link href="/api">{t("more")}</Link>
      </p>
    </div>
  );
}
