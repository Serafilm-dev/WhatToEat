import { cuisines, dishes } from "@/data/cuisines";
import { bracketSizes, type BracketSize, type Side } from "@/lib/battle";
import { shuffle } from "@/lib/shuffle";

export type Tournament = {
  tags: string[];
  limit: BracketSize;
  draw: number[];
  choices: Side[];
};

function pool(tags: string[]) {
  return dishes.flatMap((dish, id) => tags.includes(dish.tag) ? [id] : []);
}

export function drawTournament(tags: string[], limit: BracketSize): Tournament {
  return { tags, limit, draw: shuffle(pool(tags)).slice(0, limit), choices: [] };
}

// A long tournament survives a page reload in this tab. Store the original
// draw by dish source, so a change in menu order can't change earlier votes.
const key = "food-battle-v1";

export function saveTournament(game: Tournament) {
  try {
    const draw = game.draw.map(id => dishes[id].src);
    sessionStorage.setItem(key, JSON.stringify({ ...game, draw }));
  } catch {
    // The in-memory tournament still works when storage is blocked.
  }
}

export function loadTournament(): Tournament | null {
  try {
    const saved = sessionStorage.getItem(key);
    if (!saved) return null;
    const { tags, limit, draw, choices } = JSON.parse(saved);
    if (!bracketSizes.includes(limit) || !Array.isArray(tags) || !Array.isArray(draw) ||
        !Array.isArray(choices) || draw.length < 2 || choices.length >= draw.length ||
        !choices.every(side => side === 0 || side === 1)) return null;

    const validTags = cuisines.filter(c => tags.includes(c.tag)).map(c => c.tag);
    const ids = pool(validTags);
    const bySource = new Map(ids.map(id => [dishes[id].src, id]));
    if (draw.length !== Math.min(limit, ids.length) || new Set(draw).size !== draw.length ||
        !draw.every(src => bySource.has(src))) return null;
    return { tags: validTags, limit, draw: draw.map(src => bySource.get(src)!), choices };
  } catch {
    return null;
  }
}
