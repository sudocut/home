import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ActionButton } from "@/components/ActionButton";
import { API_DOCS_URL, API_OPENAPI_URL, WEB_ACCOUNT_URL } from "@/content/tracks";

type LocaleParams = { locale: string };

type PriceRow = { item: string; rate: string; sub: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = await getTranslations({ locale, namespace: "meta" });
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: meta("titleTemplate", { page: t("api") }) };
}

const DOES = ["edit", "input", "output", "shorts", "youtube"] as const;
const KEY_STEPS = ["one", "two", "three"] as const;

/**
 * The quickstart, in the order of the API's own README ("drivable over the API
 * without web", as of 2026-11-10). Every path below exists in
 * api.sudo-cut.com/openapi.json as checked on 2026-12-11. Paths are API
 * identifiers, not copy, so they live here; what each step means is in
 * messages/ under api.quickstart.
 */
const QUICKSTART = [
  {
    key: "upload",
    calls: [
      "POST /v1/uploads",
      "POST /v1/uploads/{upload_id}/complete",
      "POST /v1/uploads/from-url",
      "GET /v1/uploads/from-url/{fetch_id}",
    ],
  },
  { key: "create", calls: ["POST /v1/projects"] },
  { key: "poll", calls: ["GET /v1/projects/{project_id}/status"] },
  {
    key: "review",
    calls: [
      "GET /v1/projects/{project_id}/review",
      "POST /v1/projects/{project_id}/review",
      "POST /v1/projects/{project_id}/review/preview",
      "POST /v1/projects/{project_id}/finalize",
    ],
  },
  { key: "download", calls: ["GET /v1/projects/{project_id}/artifacts/mp4_final"] },
] as const;

/**
 * /api — what the public API does, how to get a key, a quickstart, pricing,
 * and the reference. Replaces /pricing (which now redirects here).
 *
 * Shell: the old /pricing page's .sc-block, .sc-rows and .sc-tablewrap.
 *
 * THE ONE COBALT OBJECT is "Create an API key", which leaves for Account at
 * www.sudo-cut.com — the only thing a visitor here has to do on the web.
 *
 * Pricing is what the API is configured with and what the web Billing page
 * shows (the API's configuration and the Billing page's copy, both read on
 * 2026-12-11), not the stale ₩100/minute packs the old /pricing page listed.
 * Storage is not listed: its pricing after the closure is not decided, and the
 * founders chose (2026-12-12) to leave the row out rather than state a rate.
 */
export default async function ApiPage({ params }: { params: Promise<LocaleParams> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("api");
  const closure = await getTranslations("closure");
  const messages = (await getMessages({ locale })) as unknown as {
    api: { pricing: { rows: PriceRow[] } };
  };
  const prices = messages.api.pricing.rows;

  return (
    <div className="sc-wrap">
      <section className="sc-page-head">
        <p className="sc-kicker">{t("kicker")}</p>
        <h1>{t("title")}</h1>
        <p className="sc-lede">{t("lede")}</p>
        {/* The one cobalt object on this page. */}
        <div className="sc-wait-row">
          <ActionButton href={WEB_ACCOUNT_URL}>{t("cta")}</ActionButton>
        </div>
      </section>

      <p className="sc-doc-note">
        {closure("notice")} {closure("files")}
      </p>

      <section aria-labelledby="api-does" className="sc-block">
        <header className="sc-block-head">
          <h2 id="api-does">{t("does.title")}</h2>
        </header>
        <div className="sc-block-body">
          <ul className="sc-rows">
            {DOES.map((row) => (
              <li key={row}>
                <span className="sc-k">{t(`does.${row}.key`)}</span>
                <span>{t(`does.${row}.value`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="api-key" className="sc-block">
        <header className="sc-block-head">
          <h2 id="api-key">{t("key.title")}</h2>
        </header>
        <div className="sc-block-body">
          <ol className="sc-rows">
            {KEY_STEPS.map((step) => (
              <li key={step}>
                <span className="sc-k sc-numeric">{t(`key.${step}.key`)}</span>
                <span>{t(`key.${step}.value`)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="api-quickstart" className="sc-block">
        <header className="sc-block-head">
          <h2 id="api-quickstart">{t("quickstart.title")}</h2>
        </header>
        <div className="sc-block-body">
          <ol className="sc-rows">
            {QUICKSTART.map((step, index) => (
              <li key={step.key}>
                <span className="sc-k sc-numeric">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  {t(`quickstart.${step.key}`)}
                  {step.calls.map((call) => (
                    <code className="sc-endpoint" key={call}>
                      {call}
                    </code>
                  ))}
                </span>
              </li>
            ))}
          </ol>
          <p className="sc-caveat">{t("quickstart.note")}</p>
        </div>
      </section>

      <section aria-labelledby="api-pricing" className="sc-block">
        <header className="sc-block-head">
          <h2 id="api-pricing">{t("pricing.title")}</h2>
        </header>
        <div className="sc-block-body">
          <div className="sc-tablewrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("pricing.columns.item")}</th>
                  <th scope="col">{t("pricing.columns.rate")}</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((row) => (
                  <tr key={row.item}>
                    <td>{row.item}</td>
                    <td>
                      {row.rate}
                      {row.sub ? <span className="sc-sub">{row.sub}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sc-caveat sc-caveat--mono">{t("pricing.caveat")}</p>
        </div>
      </section>

      <section aria-labelledby="api-reference" className="sc-block">
        <header className="sc-block-head">
          <h2 id="api-reference">{t("reference.title")}</h2>
        </header>
        <div className="sc-block-body">
          <ul className="sc-rows">
            <li>
              <span className="sc-k">{t("reference.docs")}</span>
              <a href={API_DOCS_URL} rel="noopener noreferrer" target="_blank">
                api.sudo-cut.com/docs
              </a>
            </li>
            <li>
              <span className="sc-k">{t("reference.openapi")}</span>
              <a href={API_OPENAPI_URL} rel="noopener noreferrer" target="_blank">
                api.sudo-cut.com/openapi.json
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
