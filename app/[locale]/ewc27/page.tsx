import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LINKS, showHomeGround } from "@/lib/links";
import { formsReady } from "@/services/forms";

// A proposal, not decided. Opens by its link only, never in the menu, the sitemap or Google. No EWC or EF logo here.
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ewc27");
  return { title: t("title"), robots: { index: false, follow: false } };
}

export default async function HomeGroundPage() {
  if (!showHomeGround()) notFound();
  const t = await getTranslations("ewc27");
  const locale = await getLocale();
  const parts = t.raw("parts") as { t: string; d: string }[];
  const rows = t.raw("fixtureRows") as string[];
  const ready = await formsReady();

  return (
    <>
      <Header />
      <main className="pb-28 pt-36">
        <div className="mx-auto max-w-6xl px-6">
          <p className="inline-block rounded-full border border-volt px-4 py-1.5 text-sm font-semibold text-volt">{t("proposal")}</p>
          <h1 className="mt-6 font-display text-6xl font-bold uppercase leading-none md:text-8xl">{t("title")}</h1>
          <p className="mt-6 max-w-2xl text-lg text-bone/80">{t("lead")}</p>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {parts.map((p) => (
              <div key={p.t} className="rounded-2xl border border-white/10 bg-ink p-7">
                <h2 className="font-display text-3xl font-bold text-volt">{p.t}</h2>
                <p className="mt-3 leading-relaxed text-bone/80">{p.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold">{t("fixtures")}</h2>
              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {rows.map((r) => <li key={r} className="flex justify-between gap-4 py-4"><span className="font-semibold">{r}</span><span className="text-bone/70">{t("tba")}</span></li>)}
              </ul>
              <a href={`${LINKS.phygital}/fan-day`} className="mt-4 inline-block py-2 text-volt underline underline-offset-4">{t("fanDay")}</a>
              <h2 className="mt-12 font-display text-3xl font-bold">{t("players")}</h2>
              <p className="mt-3 text-bone/80">{t("playersText")}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-ink/60 p-7 md:p-10">
              <h2 className="font-display text-3xl font-bold">{t("form")}</h2>
              <p className="mt-3 text-bone/80">{ready ? t("formText") : t("soon")}</p>
              {ready && <ContactForm key={locale} kind="home_ground" submit={t("submit")} choice={{ label: t("interest"), options: t.raw("options") as string[] }} />}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
