import { useState, useEffect, useRef } from 'react';
import { Character } from '../types';
import { WeaponDef, ArmorDef } from '../data/weaponsAndArmorData';

import { commitEdit, decodeLibrary, downloadJson, LIBRARY, snapshots, type Edit } from '../utils/characterLibrary';

function readLibrary() {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(LIBRARY);
    return { characters: decodeLibrary(raw), failure: null };
  } catch {
    return { characters: [] as Character[], failure: {
      message: 'No pudimos leer la colección. El original sigue intacto. Descargalo para repararlo o recuperá un respaldo en un perfil vacío.',
      raw, blocked: true
    } };
  }
}

const WEAPONS_STORAGE_KEY = 'mythweaver_standalone_custom_weapons_v1';
const ARMORS_STORAGE_KEY = 'mythweaver_standalone_custom_armors_v1';

export function useCharacterStore() {
  const [initial] = useState(readLibrary);
  const [characters, setCharacters] = useState(initial.characters);
  const [failure, setFailure] = useState(initial.failure);
  const [remote, setRemote] = useState(false);
  const [pending, setPending] = useState(0);
  const [notice, setNotice] = useState('');
  const queue = useRef(Promise.resolve());
  const stopped = useRef(!!initial.failure);
  const revisions = useRef(initial.characters);
  const recovery = useRef<string[]>([]);

  useEffect(() => {
    const changed = (e: StorageEvent) => { if (e.key === LIBRARY || !e.key) setRemote(true); };
    window.addEventListener('storage', changed);
    return () => window.removeEventListener('storage', changed);
  }, []);
  useEffect(() => {
    if (!pending && !failure?.raw) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [pending, failure]);

  const mutate = (edit: Edit) => {
    setPending(n => n + 1);
    const operation = queue.current.then(async () => {
      try {
        if (stopped.current) throw new Error('Guardado detenido. Descargá los cambios antes de recargar.');
        const next = await commitEdit(revisions.current, edit);
        // Do not silently advance the baseline of an open editor in another tab.
        const touched = edit.kind === 'delete' ? edit.id : edit.kind === 'save' ? edit.item.id : null;
        const original = revisions.current;
        const imports = edit.kind === 'import' ? next.slice(0, edit.items.length) : [];
        revisions.current = [...imports, ...next.filter(c => c.id === touched),
          ...original.filter(c => c.id !== touched && !imports.some(i => i.id === c.id))];
        setCharacters(next);
        return true;
      } catch (error) {
        stopped.current = true;
        const items = edit.kind === 'import' ? edit.items : edit.kind === 'save' ? [edit.item] : [];
        if (items.length) recovery.current.push(...items.map(i => JSON.stringify(i)));
        const message = error instanceof DOMException && error.name === 'QuotaExceededError'
          ? 'No hay espacio disponible. Descargá los cambios antes de salir.'
          : error instanceof Error ? error.message : 'No se pudo guardar. Descargá los cambios.';
        setFailure({ message, blocked: true, raw: recovery.current.length ? '[' + recovery.current.join(',') + ']' : null });
        return false;
      } finally { setPending(n => n - 1); }
    });
    queue.current = operation.then(() => {});
    return operation;
  };

  const downloadCopy = async (which: 'original' | 'previous') => {
    try {
      const raw = await snapshots(which);
      if (raw) downloadJson('mythweaver-' + which + '-' + Date.now(), raw);
      setNotice(raw ? 'Se descargó la copia. Importala en un perfil vacío para revisarla.' : 'Todavía no hay una copia de ese momento.');
    } catch { setNotice('No se pudo leer el respaldo local.'); }
  };

  const [activeCharacterId, setActiveCharacterId] = useState<string | null>(null);
  const readCatalog = <T extends WeaponDef | ArmorDef>(key: string): T[] => {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(data) || data.some(item => !item || typeof item.name !== 'string' || !item.id))
      throw new Error('Catálogo dañado. Se conserva el original.');
    return data;
  };
  const initialCatalog = <T extends WeaponDef | ArmorDef>(key: string) => {
    try { return readCatalog<T>(key); } catch { return []; }
  };
  const [customWeapons, setCustomWeapons] = useState(() => initialCatalog<WeaponDef>(WEAPONS_STORAGE_KEY));
  const [customArmors, setCustomArmors] = useState(() => initialCatalog<ArmorDef>(ARMORS_STORAGE_KEY));

  const updateCatalog = <T extends WeaponDef | ArmorDef>(
    key: string, set: (rows: T[]) => void, change: (rows: T[]) => T[]
  ) => {
    const next = change(readCatalog<T>(key));
    localStorage.setItem(key, JSON.stringify(next));
    set(next);
  };

  const exportCatalog = () => {
    try {
      downloadJson('mythweaver-equipo-' + Date.now(), JSON.stringify({
        format: 'mythweaver-equipment-v1', weapons: readCatalog(WEAPONS_STORAGE_KEY), armor: readCatalog(ARMORS_STORAGE_KEY)
      }, null, 2));
    } catch { setNotice('No se pudo leer el catálogo. Se conservó la copia local.'); }
  };
  const importCatalog = (input: { weapons: WeaponDef[]; armor: ArmorDef[] }) => {
    if (!Array.isArray(input.weapons) || !Array.isArray(input.armor) ||
        input.weapons.some(i => !Array.isArray(i?.properties) || typeof i.damageDice !== 'string') ||
        input.armor.some(i => !Number.isFinite(i?.baseAc)) ||
        [...input.weapons, ...input.armor].some(i => typeof i?.name !== 'string' || !i.name || typeof i.id !== 'string' || !i.id))
      throw new Error('El catálogo está incompleto.');
    const add = <T extends WeaponDef | ArmorDef>(incoming: T[]) => (rows: T[]) => {
      const ids = new Set(rows.map(x => x.id));
      for (const item of incoming) {
        if (rows.some(r => r.id === item.id && JSON.stringify(r) === JSON.stringify(item))) continue;
        const id = ids.has(item.id) ? 'custom-' + crypto.randomUUID() : item.id;
        rows.push({ ...item, id });
        ids.add(id);
      }
      return rows;
    };
    updateCatalog(WEAPONS_STORAGE_KEY, setCustomWeapons, add(input.weapons));
    updateCatalog(ARMORS_STORAGE_KEY, setCustomArmors, add(input.armor));
  };

  const saveCharacter = (item: Character) => mutate({ kind: 'save', item });
  const deleteCharacter = (id: string) => mutate({ kind: 'delete', id });

  const duplicateCharacter = (id: string): Character | null => {
    const existing = characters.find((c) => c.id === id);
    if (!existing) return null;
    const duplicated: Character = {
      ...existing,
      id: 'char-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      name: `${existing.name} (Copia)`,
      lastSavedAt: new Date().toISOString(),
    };
    saveCharacter(duplicated);
    return duplicated;
  };

  const importCharacters = (items: Character[]) => mutate({ kind: 'import', items });

  const exportAllJson = () => downloadJson('mythweaver_heroes_backup_' + Date.now(), JSON.stringify(characters, null, 2));
  const exportSingleJson = (char: Character) => downloadJson((char.name || 'Heroe').replace(/[^a-z0-9]/gi, '_') + '_dnd5e', JSON.stringify(char, null, 2));

  const editCatalog = <T extends WeaponDef | ArmorDef>(
    key: string, set: (rows: T[]) => void, id: string, item?: T
  ) => {
    try {
      updateCatalog<T>(key, set, rows => {
        const result = rows.filter(row => row.id !== id);
        if (item) result.push(item);
        return result;
      });
    } catch { window.alert('No se pudo guardar el equipo. Se conserva el catálogo anterior.'); }
  };
  const saveCustomWeapon = (w: WeaponDef) => editCatalog<WeaponDef>(WEAPONS_STORAGE_KEY, setCustomWeapons, w.id, w);
  const saveCustomArmor = (a: ArmorDef) => editCatalog<ArmorDef>(ARMORS_STORAGE_KEY, setCustomArmors, a.id, a);
  const deleteCustomWeapon = (id: string) => editCatalog<WeaponDef>(WEAPONS_STORAGE_KEY, setCustomWeapons, id);
  const deleteCustomArmor = (id: string) => editCatalog<ArmorDef>(ARMORS_STORAGE_KEY, setCustomArmors, id);

  return {
    characters, failure, pending, remote, downloadCopy, notice, exportCatalog, importCatalog,
    activeCharacterId,
    setActiveCharacterId,
    saveCharacter,
    deleteCharacter,
    duplicateCharacter,
    importCharacters,
    exportAllJson,
    exportSingleJson,
    customWeapons,
    customArmors,
    saveCustomWeapon,
    deleteCustomWeapon,
    saveCustomArmor,
    deleteCustomArmor,
  };
}
