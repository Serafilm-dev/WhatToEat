export const bracketSizes = [32, 64, 128] as const;
export type BracketSize = typeof bracketSizes[number];
export type Side = 0 | 1;
type Pair = [number, number];

export type Round = {
  size: number;
  byes: number[];
  matches: { pair: Pair; winner?: number }[];
};

export function battlePlan(available: number, limit: BracketSize) {
  const count = Math.min(available, limit);
  // All entrants advance together through any completely empty rounds.
  const size = count < 2 ? count : 2 ** Math.ceil(Math.log2(count));
  return { count, size, byes: size - count, total: Math.max(0, count - 1) };
}

// Fold seeds into opposite halves so opening byes are spread across the bracket.
// The draw is shuffled once. Replaying a shorter list of choices undoes a vote
// without ever redrawing an opponent or counting a bye as a match.
export function buildBracket(draw: readonly number[], choices: readonly Side[]) {
  let seeds = [0];
  while (seeds.length < draw.length) {
    const last = seeds.length * 2 - 1;
    seeds = seeds.flatMap(seed => [seed, last - seed]);
  }
  let slots = seeds.map(seed => draw[seed]);
  const rounds: Round[] = [];
  let cursor = 0;
  while (slots.length > 1) {
    const round: Round = { size: slots.length, byes: [], matches: [] };
    const next: number[] = [];
    for (let i = 0; i < slots.length; i += 2) {
      const left = slots[i];
      const right = slots[i + 1];
      if (right === undefined) {
        round.byes.push(left);
        next.push(left);
        continue;
      }
      const pair: Pair = [left, right];
      const choice = choices[cursor++];
      const winner = choice === undefined ? undefined : pair[choice];
      round.matches.push({ pair, winner });
      if (winner !== undefined) next.push(winner);
    }
    rounds.push(round);
    const index = round.matches.findIndex(match => match.winner === undefined);
    if (index !== -1) {
      return { rounds, current: { round, index, pair: round.matches[index].pair }, champion: null };
    }
    slots = next;
  }
  return { rounds, current: null, champion: slots[0] };
}
