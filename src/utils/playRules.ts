import type { Character, ClassResource } from '../types';

export function adjustHealth(c: Character, delta: number): Character {
  const absorbed = delta < 0 ? Math.min(-delta, Math.max(0, c.tempHp || 0)) : 0;
  const currentHp = Math.max(0, Math.min(c.maxHp, c.currentHp + delta + absorbed));
  return { ...c, currentHp, tempHp: (c.tempHp || 0) - absorbed };
}

export function restoreResources(resources: ClassResource[], rest: 'short' | 'long', useSorcery = false) {
  const points = resources.find(r => r.id === 'res-sorcery-pts');
  const available = resources.find(r => r.id === 'res-restauracion-hechicera');
  const recover = rest === 'short' && useSorcery && points && points.current < points.max &&
    available?.resetOn === 'long' && available.current > 0;
  return resources.map(r => {
    if (recover && r === points) return { ...r, current: Math.min(r.max, r.current + Math.floor(r.max / 2)) };
    if (recover && r === available) return { ...r, current: r.current - 1 };
    if (rest === 'long') return { ...r, current: r.max };
    if (r.recoverAmount && r.recoverAmount > 0) return { ...r, current: Math.min(r.max, r.current + r.recoverAmount) };
    return r.resetOn === 'short' ? { ...r, current: r.max } : r;
  });
}

export const barbarianLevelOf = (c: Character) =>
  c.multiclass && c.multiclass.length > 1
    ? c.multiclass.find(m => /b[aá]rbar/i.test(m.className))?.level || 0
    : /b[aá]rbar/i.test(c.class) ? c.level : 0;

export function hitDiceRestored(level: number, edition: Character['edition']) {
  return edition === '5.5e' ? level : Math.max(1, Math.floor(level / 2));
}

export const healFromDie = (roll: number, mod: number, edition: Character['edition']) =>
  Math.max(edition === '5.5e' ? 1 : 0, roll + mod);
