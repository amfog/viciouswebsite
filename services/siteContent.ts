import { supabase } from "@/lib/supabase";
import { achievements as ownResults } from "@/data/achievements";
import { leaders as ownLeaders } from "@/data/leadership";
import type { Achievement, Leader, NewsItem } from "@/types";

/**
 * News, results and leadership written in Vicious OS > Websites.
 * When the database has nothing or does not answer, the entries in /data are used, so a page is never empty.
 */
type Post = {
  key: string; site: string; title_en: string; title_ar: string | null; game: string | null; place: number | null;
  result_en: string | null; result_ar: string | null; starts_on: string; ends_on: string | null; source_url: string; image_url: string | null;
};

async function posts(kind: "news" | "result"): Promise<Post[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from("public_site_posts").select("*").eq("kind", kind).in("site", ["vicious", "both"]).order("starts_on", { ascending: false });
  return error ? [] : ((data ?? []) as Post[]);
}

export async function getResults(): Promise<Achievement[]> {
  const live = (await posts("result")).map((p): Achievement => ({
    id: p.key,
    title: { en: p.title_en, ar: p.title_ar || p.title_en },
    competition: { en: p.title_en, ar: p.title_ar || p.title_en },
    placement: p.place ?? 0,
    result: p.result_en ? { en: p.result_en, ar: p.result_ar || p.result_en } : undefined,
    year: Number(p.starts_on.slice(0, 4)),
    game: p.game ?? "",
    source: p.source_url,
  }));
  if (live.length === 0) return ownResults;
  // Best place of the newest year first. Titles that are only in the code (2024) stay after them.
  const best = (a: Achievement) => a.placement || 99;
  return [...live.sort((a, b) => b.year - a.year || best(a) - best(b)), ...ownResults.filter((a) => !a.source)];
}

export async function getSiteNews(): Promise<NewsItem[]> {
  return (await posts("news")).map((p) => ({
    id: p.key, source: "manual", sourceUrl: p.source_url, caption: p.title_en, captionAr: p.title_ar ?? undefined,
    mediaType: "text", mediaPlaceholder: true, publishedAt: `${p.starts_on}T12:00:00Z`,
  }));
}

export async function getLeaders(): Promise<Leader[]> {
  if (!supabase) return ownLeaders;
  const { data, error } = await supabase.from("public_site_leaders").select("*").order("sort");
  if (error || !data?.length) return ownLeaders;
  return data.map((l) => ({ id: l.key, slug: l.key, name: l.name, role: { en: l.role_en, ar: l.role_ar || l.role_en }, photoSrc: l.photo_url ?? undefined }));
}
