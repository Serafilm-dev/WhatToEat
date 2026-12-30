import assert from "node:assert/strict";
import test from "node:test";
import { battlePlan, bracketSizes, buildBracket } from "../src/lib/battle.ts";
import { shuffle } from "../src/lib/shuffle.ts";

test("short decks skip empty rounds and never need filler dishes", () => {
  assert.deepEqual(battlePlan(50, 64), { count: 50, size: 64, byes: 14, total: 49 });
  assert.deepEqual(battlePlan(15, 128), { count: 15, size: 16, byes: 1, total: 14 });
  assert.deepEqual(battlePlan(20, 32), { count: 20, size: 32, byes: 12, total: 19 });
  assert.deepEqual(battlePlan(175, 128), { count: 128, size: 128, byes: 0, total: 127 });
});

test("byes go straight through and undo across rounds restores the exact pair", () => {
  const draw = [0, 1, 2, 3, 4];
  const first = buildBracket(draw, []);
  assert.deepEqual(first.current.round.byes, [0, 1, 2]);
  assert.deepEqual(first.current.pair, [3, 4]);
  const choices = [1, 0];
  assert.deepEqual(buildBracket(draw, choices).current.pair, [1, 2]);
  assert.deepEqual(buildBracket(draw, choices.slice(0, 1)).current.pair, [0, 4]);
  assert.deepEqual(buildBracket(draw, choices.slice(0, 0)), first);
  assert.equal(buildBracket(draw, [1, 0, 0, 0]).champion, 0);
});

test("every pool size produces exactly one champion after N - 1 real votes", () => {
  for (const limit of bracketSizes) {
    for (let available = 2; available <= 175; available++) {
      const pool = Array.from({ length: available }, (_, i) => i);
      const plan = battlePlan(available, limit);
      const draw = shuffle(pool).slice(0, limit);
      const alive = new Set(draw);
      const votes = [];
      assert.equal(alive.size, plan.count);
      for (let i = 0; i < plan.total; i++) {
        const { current, rounds } = buildBracket(draw, votes);
        assert.equal(rounds[0].byes.length, plan.byes);
        assert.equal(rounds[0].matches.length * 2 + plan.byes, plan.count);
        if (rounds.length > 1) assert.equal(current.round.byes.length, 0);
        const [left, right] = current.pair;
        assert(left !== right && alive.has(left) && alive.has(right));
        const vote = i % 2;
        alive.delete(current.pair[1 - vote]);
        votes.push(vote);
      }
      const { current, champion } = buildBracket(draw, votes);
      assert.equal(current, null);
      assert.deepEqual([...alive], [champion]);
    }
  }
});
