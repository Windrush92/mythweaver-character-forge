import type { Character } from '../types';

export const LIBRARY = 'mythweaver_standalone_characters_v1';
export type Edit =
  | { kind: 'import'; items: Character[] }
  | { kind: 'save'; item: Character }
  | { kind: 'delete'; id: string };

const row = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
const label = (v: unknown) => typeof v === 'string' && v.trim().length > 0;
const listFields = ['inventory', 'equippedItems', 'skills', 'languages', 'tools', 'savingThrows', 'weaponMasteries'];
const records = ['attacks', 'classResources', 'spells', 'feats', 'multiclass'];

export function validateCharacter(v: unknown, index = 0): asserts v is Character {
  if (!row(v) || !['id','name','class','race'].every(k => label(v[k])) ||
    !Number.isInteger(v.level) || v.level < 1 || !Number.isFinite(v.currentHp) || !Number.isFinite(v.maxHp) ||
    !row(v.stats) || !['str','dex','con','int','wis','cha'].every(k => Number.isFinite(v.stats[k])) ||
    listFields.some(k => v[k] != null && (!Array.isArray(v[k]) || !v[k].every((x: unknown) => typeof x === 'string'))) ||
    records.some(k => v[k] != null && (!Array.isArray(v[k]) || !v[k].every(row))) ||
    v.classResources?.some((r: any) => !label(r.id) || !Number.isFinite(r.max) || !Number.isFinite(r.current)) ||
    v.multiclass?.some((r: any) => !label(r.className) || !Number.isFinite(r.level)) ||
    (v.creatorState != null && !row(v.creatorState)) || (v.spellSlots != null && !row(v.spellSlots))) {
    throw new Error('Ficha ' + (index + 1) + ' incompleta o incompatible. Revisá identidad, clase, atributos, PG y listas.');
  }
}

// Resolve pre-existing duplicates deterministically in memory. The original bytes
// stay untouched until an explicit mutation has a durable recovery snapshot.
export function decodeLibrary(raw: string | null): Character[] {
  if (raw === null) return [];
  const items: unknown = JSON.parse(raw);
  if (!Array.isArray(items)) throw new Error('Se esperaba una colección de personajes.');
  items.forEach(validateCharacter);
  const reserved = new Set(items.map(c => c.id));
  const seen = new Set<string>();
  return items.map((c, i) => {
    if (!seen.has(c.id)) { seen.add(c.id); return c; }
    let id = c.id + '-recuperado-' + i;
    while (reserved.has(id)) id += '-copia';
    reserved.add(id);
    return { ...c, id };
  });
}

export function importData(input: unknown): Character[] {
  const items = Array.isArray(input) ? input : [input];
  if (!items.length) throw new Error('El archivo no contiene personajes.');
  items.forEach(validateCharacter);
  return items;
}

export function changeLibrary(latest: Character[], base: Character[], edit: Edit): Character[] {
  if (edit.kind === 'import') {
    const used = new Set(latest.map(c => c.id));
    const copies = importData(edit.items).map(c => {
      if (!used.has(c.id)) { used.add(c.id); return c; }
      let id: string;
      do { id = 'char-' + crypto.randomUUID(); } while (used.has(id));
      used.add(id);
      return { ...c, id, name: c.name + ' (Importado)' };
    });
    return [...copies, ...latest];
  }
  const id = edit.kind === 'delete' ? edit.id : edit.item.id;
  const prev = base.find(c => c.id === id);
  const current = latest.find(c => c.id === id);
  if (JSON.stringify(prev) !== JSON.stringify(current)) {
    throw new Error('Otra pestaña modificó o eliminó esta ficha. No se sobrescribió la versión guardada.');
  }
  if (edit.kind === 'delete') return latest.filter(c => c.id !== id);
  validateCharacter(edit.item);
  const updated = { ...edit.item, lastSavedAt: new Date().toISOString() };
  return current ? latest.map(c => c.id === id ? updated : c) : [updated, ...latest];
}

// Keep the first pre-upgrade snapshot and the state before the last operation.
// IndexedDB does not double the size of the collection in localStorage.
export async function snapshots(mode: 'original' | 'previous' | 'save', raw?: string): Promise<string | undefined> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('mythweaver-recovery-v1', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('copies');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Cerrá las demás ventanas para preparar el respaldo.'));
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('copies', mode === 'save' ? 'readwrite' : 'readonly');
      const store = tx.objectStore('copies');
      const first = store.get(mode === 'save' ? 'original' : mode);
      if (mode === 'save') first.onsuccess = () => {
        if (first.result === undefined) store.put(raw, 'original');
        store.put(raw, 'previous');
      };
      tx.oncomplete = () => resolve(first.result);
      tx.onabort = () => reject(tx.error || new Error('No se pudo completar la copia de seguridad.'));
    });
  } finally { db.close(); }
}

export async function commitEdit(base: Character[], edit: Edit) {
  if (!navigator.locks) throw new Error('No se pudo asegurar una escritura exclusiva. Abrí la app desde HTTPS o en el programa de escritorio.');
  return navigator.locks.request(LIBRARY, async () => {
    const raw = localStorage.getItem(LIBRARY);
    const latest = decodeLibrary(raw);
    const next = changeLibrary(latest, base, edit);
    const encoded = JSON.stringify(next);
    if (raw && latest.length) await snapshots('save', raw);
    // Also protect against an old build that does not take the lock.
    if (localStorage.getItem(LIBRARY) !== raw) throw new Error('Cambió la colección. Guardado cancelado.');
    localStorage.setItem(LIBRARY, encoded);
    if (localStorage.getItem(LIBRARY) !== encoded) throw new Error('No se pudo verificar la escritura.');
    return next;
  });
}

export function downloadJson(name: string, raw: string) {
  const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
