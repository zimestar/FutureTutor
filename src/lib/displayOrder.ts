/**
 * Display order for training answers. The authored content tends to put the
 * right answer at the same position, and most questions have only two or
 * three choices, so a plain shuffle still leaves long runs. Instead the right
 * answer is placed by an irregular pattern that changes from one question to
 * the next, and the other choices are shuffled around it.
 *
 * Everything is deterministic (same input → same order), so server and
 * client render alike. Functions return ORIGINAL indexes: answers keep being
 * recorded and scored by original index.
 */

// Irregular, never more than two identical in a row, balanced overall.
const PATTERN_2 = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0];
const PATTERN_3 = [1, 0, 2, 2, 0, 1, 0, 2, 1, 1, 2, 0, 2, 1, 0, 1];

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items: number[], seed: string): number[] {
  const random = seeded(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Order for one multiple-choice question; `slot` is its position in the module. */
export function choiceOrder(correct: boolean[], slot: number, seed: string): number[] {
  const right = correct.findIndex(Boolean);
  const others = shuffle(correct.map((_, i) => i).filter((i) => i !== right), seed);
  if (right < 0) return others;
  const pattern = correct.length === 2 ? PATTERN_2 : PATTERN_3;
  const at = pattern[slot % pattern.length] % correct.length;
  return [...others.slice(0, at), right, ...others.slice(at)];
}

/** Order for a two-bucket sort: alternates buckets irregularly instead of grouping them. */
export function sortOrder(buckets: (0 | 1)[]): number[] {
  const queues: [number[], number[]] = [[], []];
  buckets.forEach((b, i) => queues[b].push(i));
  const order: number[] = [];
  for (let k = 0; order.length < buckets.length; k++) {
    const want = PATTERN_2[k % PATTERN_2.length] as 0 | 1;
    const queue = queues[want].length ? queues[want] : queues[want === 0 ? 1 : 0];
    order.push(queue.shift()!);
  }
  return order;
}
