import { getTranslations, getLocale } from "next-intl/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "@/i18n/navigation";
import { MotionReveal } from "@/components/MotionReveal";
import { PlaceholderBox } from "@/components/PlaceholderBox";
import { getLeaders } from "@/services/siteContent";
import type { Locale } from "@/types";
import { Eye, Target, Sparkles } from "lucide-react";

export async function generateMetadata() {
  const t = await getTranslations("about");
  return { title: t("title") };
}

export default async function AboutPage() {
  const t = await getTranslations("about");
  const tLeadership = await getTranslations("leadership");
  const locale = (await getLocale()) as Locale;
  const leaders = await getLeaders();
  const values = t.raw("values.list") as string[];

  return (
    <>
      <Header />
      <main className="pb-28 pt-40">
        <div className="mx-auto max-w-4xl px-6">
          <p className="font-display text-sm font-semibold tracking-[0.3em] text-volt">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-6xl">{t("title")}</h1>
          <div className="mt-8 space-y-4 text-bone/70">
            <p>{t("body1")}</p>
            <p>{t("body2")}</p>
            <p>{t("body3")}</p>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-6xl px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { Icon: Eye, key: "vision" as const },
              { Icon: Target, key: "mission" as const },
              { Icon: Sparkles, key: "values" as const },
            ].map(({ Icon, key }, i) => (
              <MotionReveal key={key} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-ink p-7">
                  <Icon className="h-6 w-6 text-volt" strokeWidth={1.5} />
                  <h3 className="mt-4 font-display text-lg font-semibold">{t(`${key}.title`)}</h3>
                  {key === "values" ? (
                    <ul className="mt-3 space-y-1.5 text-sm text-bone/65">
                      {values.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-bone/65">{t(`${key}.body`)}</p>
                  )}
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-6xl px-6">
          <MotionReveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-volt">
              {t("leadership")}
            </h2>
            <Link
              href="/leadership"
              className="text-sm font-semibold uppercase tracking-widest text-volt hover:underline"
            >
              {tLeadership("viewAll")}
            </Link>
          </MotionReveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {leaders.map((l, i) => (
              <MotionReveal key={l.id} delay={i * 0.08}>
                <Link href="/leadership" className="group block">
                  <PlaceholderBox ratio="aspect-square" src={l.photoSrc} label={l.name} />
                  <p className="mt-3 font-display font-semibold transition group-hover:text-volt">
                    {l.name}
                  </p>
                  <p className="text-sm text-bone/60">{l.role[locale]}</p>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-6xl px-6">
          <MotionReveal className="rounded-3xl border border-white/10 bg-ink p-8 md:p-14">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t("inclusion.title")}</h2>
            <p className="mt-3 max-w-2xl text-bone/70">{t("inclusion.body")}</p>
          </MotionReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
