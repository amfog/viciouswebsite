import type { Player, Team } from "@/types";
import type { Roster } from "./RosterRepository";
import { MockRosterRepository } from "./MockRosterRepository";
import { SupabaseRosterRepository } from "./SupabaseRosterRepository";

const mock = new MockRosterRepository();
const live = new SupabaseRosterRepository();

let cached: Roster | null = null;

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Rebuild the team list from the players themselves.
 *
 * This exists because of a real outage shape, not a hypothetical one: the
 * database held 48 live players and zero teams, so `/teams` rendered an
 * empty grid and every `/teams/[slug]` 404'd, while the mock fallback
 * never fired — there *was* live data, just not all of it.
 *
 * A roster is one referential graph: players carry `teamId`, teams carry
 * `playerIds`. Half-live/half-mock would dangle every reference, so when
 * teams are missing they are derived from the players' own divisions
 * instead. The graph always closes.
 */
function deriveTeamsFromPlayers(players: Player[]): Team[] {
  const byGame = new Map<string, Player[]>();
  for (const p of players) {
    if (!p.game) continue;
    byGame.set(p.game, [...(byGame.get(p.game) ?? []), p]);
  }

  return [...byGame.entries()].map(([game, members]) => {
    const slug = slugify(game);
    return {
      id: members[0].teamId || slug,
      slug,
      name: game,
      game,
      gameIcon: slug,
      country: members[0].country ?? "",
      playerIds: members.map((m) => m.id),
      status: "active" as const,
    };
  });
}

/**
 * Live-first with per-collection fallback.
 *
 * - Nothing live at all      -> the full mock roster (site is never blank).
 * - Players live, no teams   -> teams derived from those players.
 * - Teams live, no players   -> teams render with empty rosters.
 * - Both live                -> both used as-is.
 *
 * Cached per server instance/build; the roster does not change often
 * enough to justify a query per request.
 */
export async function getRoster(): Promise<Roster> {
  if (cached) return cached;

  try {
    const { players, teams } = await live.getRoster();

    if (players.length > 0 || teams.length > 0) {
      cached = {
        players,
        teams: teams.length > 0 ? teams : deriveTeamsFromPlayers(players),
      };
      return cached;
    }
  } catch {
    // fall through to mock
  }

  cached = await mock.getRoster();
  return cached;
}

export async function getAllTeams(): Promise<Team[]> {
  return (await getRoster()).teams;
}

export async function getAllPlayers(): Promise<Player[]> {
  return (await getRoster()).players;
}

export async function getTeamBySlug(slug: string): Promise<Team | undefined> {
  return (await getRoster()).teams.find((t) => t.slug === slug);
}

export async function getPlayerBySlug(slug: string): Promise<Player | undefined> {
  return (await getRoster()).players.find((p) => p.slug === slug);
}

export async function getPlayersByTeam(teamId: string): Promise<Player[]> {
  return (await getRoster()).players.filter((p) => p.teamId === teamId);
}
