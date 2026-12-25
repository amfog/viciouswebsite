import type { NewsItem } from "@/types";
import type { NewsRepository } from "./NewsRepository";

/** Real news with an official page behind each one. Used while Instagram and X are not connected. Add a line only with a link. */
const items: NewsItem[] = [
  { id: "ewc26-crossfire", source: "manual", publishedAt: "2026-08-22T12:00:00Z", mediaType: "text", mediaPlaceholder: true,
    sourceUrl: "https://esportsworldcup.com/en/competitions/2026/crossfire",
    caption: "CrossFire at the Esports World Cup 2026: The Vicious finish in shared 9th place.", captionAr: "كروس فاير في كأس العالم للرياضات الإلكترونية 2026: فيشس في المركز التاسع مناصفة." },
  { id: "gotf26", source: "manual", publishedAt: "2026-08-09T12:00:00Z", mediaType: "text", mediaPlaceholder: true,
    sourceUrl: "https://astana2026.gofuture.games/en/disciplines/phygital-football",
    caption: "Phygital Football in Astana: The Vicious play at the Games of the Future 2026.", captionAr: "كرة القدم الفيجيتال في أستانا: فيشس يشارك في ألعاب المستقبل 2026." },
  { id: "ewc26-pubg", source: "manual", publishedAt: "2026-07-26T12:00:00Z", mediaType: "text", mediaPlaceholder: true,
    sourceUrl: "https://esportsworldcup.com/en/competitions/2026/pubg-battlegrounds",
    caption: "Second place in PUBG: Battlegrounds at the Esports World Cup 2026.", captionAr: "المركز الثاني في PUBG: Battlegrounds في كأس العالم للرياضات الإلكترونية 2026." },
];

export class OfficialNewsRepository implements NewsRepository {
  async getLatest(limit = 6): Promise<NewsItem[]> {
    return items.slice(0, limit);
  }
}
