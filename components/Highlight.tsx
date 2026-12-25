import { getTranslations } from "next-intl/server";
import { MotionReveal } from "./MotionReveal";

/** The strongest true fact of the club, first thing under the hero. */
export async function Highlight() {
  const t = await getTranslations("highlight");
  return (
    <section className="bg-volt text-void">
      <MotionReveal className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6 py-14">
        <div>
          <p className="text-base font-semibold">{t("eyebrow")}</p>
          <p className="mt-2 font-display text-5xl font-bold uppercase leading-none md:text-7xl">{t("place")}</p>
          <p className="mt-3 text-xl font-semibold">{t("game")}</p>
          <p className="mt-1 text-base">{t("facts")}</p>
        </div>
        <a href="https://esportsworldcup.com/en/competitions/2026/pubg-battlegrounds" target="_blank" rel="noreferrer"
          className="rounded-full bg-void px-6 py-3 text-sm font-bold text-bone">{t("source")}</a>
      </MotionReveal>
    </section>
  );
}
