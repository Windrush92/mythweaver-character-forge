import type { Character } from '../types';

// Compare two projections of the form, not a regenerated level-1 loadout
// against the player's actual inventory, notes or counters.
export function mergeCreatorEdit(saved: Character, baseline: Character, next: Character): Character {
  const result: Character = { ...saved };
  const different = (a: unknown, b: unknown) => JSON.stringify(a) !== JSON.stringify(b);
  const changes = Object.keys(next.creatorState || {}).filter(k =>
    k !== 'currentStep' && different(baseline.creatorState?.[k], next.creatorState?.[k]));
  const identity: Record<string, keyof Character> = {
    characterName: 'name', playerName: 'playerName', alignment: 'alignment',
    personalityTraits: 'personalityTraits', ideals: 'ideals', bonds: 'bonds', flaws: 'flaws',
    backstoryBrief: 'backstory', avatarUrl: 'avatarUrl', avatarFrame: 'avatarFrame',
    avatarOffsetY: 'avatarOffsetY', avatarScale: 'avatarScale',
  };
  const structure = changes.some(k => !identity[k]);
  for (const key of changes) {
    if (identity[key]) Object.assign(result, { [identity[key]]: next[identity[key]] });
  }
  if (saved.creatorState || structure) {
    const state = { ...(saved.creatorState || {}) };
    for (const key of changes) state[key] = next.creatorState?.[key];
    result.creatorState = state;
  }
  if (!structure) return result;

  const protectedFields = new Set(['id','currentHp','tempHp','lastSavedAt','notes','creatorState',
    'gold','silver','copper','platinum','classResources','spellSlots','inventory','spells','attacks','equippedItems']);
  for (const key of Object.keys(next) as (keyof Character)[]) {
    if (!protectedFields.has(key) && different(baseline[key], next[key])) Object.assign(result, { [key]: next[key] });
  }
  if (different(next.maxHp, baseline.maxHp)) result.currentHp = Math.min(saved.currentHp, next.maxHp);
  if (different(next.classResources, baseline.classResources)) {
    const previous = saved.classResources || [];
    const generated = next.classResources || [];
    result.classResources = generated.map(r => {
      const before = previous.find(x => x.id === r.id);
      return before ? { ...r, current: Math.min(before.current, r.max) } : r;
    });
    result.classResources.push(...previous.filter(p => !generated.some(r => r.id === p.id)));
  }
  if (different(next.spellSlots, baseline.spellSlots)) {
    result.spellSlots = { ...saved.spellSlots };
    for (const [level, slot] of Object.entries(next.spellSlots || {})) {
      const key = level as keyof typeof result.spellSlots;
      result.spellSlots[key] = { ...slot, used: Math.min(slot.max, saved.spellSlots?.[key]?.used || 0) };
    }
  }
  for (const key of ['inventory','equippedItems','spells','attacks'] as const) {
    if (!different(next[key], baseline[key])) continue;
    const entries = [...(saved[key] || [])];
    const name = (item: typeof entries[number]) => typeof item === 'string' ? item : item.name;
    const wanted = new Set((next[key] || []).map(name));
    const removed = new Set((baseline[key] || []).map(name).filter(n => !wanted.has(n)));
    const kept = entries.filter(x => !removed.has(name(x)));
    const seen = new Set([...kept, ...(baseline[key] || [])].map(name));
    Object.assign(result, { [key]: [...kept, ...(next[key] || []).filter(x => !seen.has(name(x)))] });
  }
  return result;
}
