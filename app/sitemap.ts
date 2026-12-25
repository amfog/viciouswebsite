import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllTeams, getAllPlayers } from "@/services/roster";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vicioussa.vercel.app";

/**
 * Built from the same roster the pages render.
 *
 * This previously imported `teams` from `@/data/teams` — the bundled mock
 * set — while every page had already moved to the live roster. The two
 * disagreed completely: of the 10 slugs the sitemap advertised, 2 existed.
 * It listed 8 divisions that 404 and omitted 11 that resolve.
 *
 * Same root cause as the outage this repo was audited for: one surface
 * left on mock data after the rest went live. A sitemap is exactly where
 * that hides, because nobody opens it.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ["", "/teams", "/news", "/about", "/leadership", "/partners", "/contact"];
  const [teams, players] = await Promise.all([getAllTeams(), getAllPlayers()]);

  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({ url: `${BASE_URL}/${locale}${path}`, lastModified });
    }
    for (const team of teams) {
      entries.push({ url: `${BASE_URL}/${locale}/teams/${team.slug}`, lastModified });
    }
    for (const player of players) {
      entries.push({ url: `${BASE_URL}/${locale}/players/${player.slug}`, lastModified });
    }
  }

  return entries;
}
