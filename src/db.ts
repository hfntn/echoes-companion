import { openDB } from 'idb';

const NAME = 'echoes-companion';
const STORE = 'state';
const KEY = 'save-v1';
const CORRUPT_BACKUP_KEY = 'save-v1-corrupt-backup';

export type Save = {
  schema: 1;
  updatedAt: string;
  counts: Record<string, number>;
  checked: string[];
  favorites: string[];
  wishlist: string[];
  notes: string;
  goals: string[];
  lastSection: string;
  dark: boolean;
};

export type ReadSaveOutcome =
  | { status: 'ok'; save: Save }
  | { status: 'corrupt'; save: Save; backupSaved: boolean }
  | { status: 'unavailable'; save: Save };

export const emptySave = (): Save => ({
  schema: 1,
  updatedAt: new Date().toISOString(),
  counts: {},
  checked: [],
  favorites: [],
  wishlist: [],
  notes: '',
  goals: [],
  lastSection: 'Accueil',
  dark: false
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeSave(value: unknown): Save {
  if (!isRecord(value) || value.schema !== 1) throw new Error('Sauvegarde incompatible ou invalide.');
  const countsValue = value.counts === undefined ? {} : value.counts;
  if (!isRecord(countsValue) || Object.values(countsValue).some(count => typeof count !== 'number' || !Number.isFinite(count) || count < 0)) {
    throw new Error('Les compteurs de la sauvegarde sont invalides.');
  }
  const stringArray = (key: 'checked' | 'favorites' | 'wishlist' | 'goals'): string[] => {
    const item = value[key];
    if (item === undefined) return [];
    if (!Array.isArray(item) || item.some(entry => typeof entry !== 'string')) throw new Error('Les listes de la sauvegarde sont invalides.');
    return [...new Set(item)];
  };
  if (value.notes !== undefined && typeof value.notes !== 'string') throw new Error('Les notes de la sauvegarde sont invalides.');
  if (value.lastSection !== undefined && typeof value.lastSection !== 'string') throw new Error('La rubrique enregistrée est invalide.');
  if (value.dark !== undefined && typeof value.dark !== 'boolean') throw new Error('Le réglage de thème est invalide.');
  if (value.updatedAt !== undefined && typeof value.updatedAt !== 'string') throw new Error('La date de sauvegarde est invalide.');

  return {
    ...emptySave(),
    updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : new Date().toISOString(),
    counts: { ...countsValue } as Record<string, number>,
    checked: stringArray('checked'),
    favorites: stringArray('favorites'),
    wishlist: stringArray('wishlist'),
    goals: stringArray('goals'),
    notes: typeof value.notes === 'string' ? value.notes : '',
    lastSection: typeof value.lastSection === 'string' ? value.lastSection : 'Accueil',
    dark: typeof value.dark === 'boolean' ? value.dark : false
  };
}

async function db() {
  return openDB(NAME, 1, { upgrade(database) { database.createObjectStore(STORE); } });
}

function triggerJsonDownload(payload: unknown, filename: string): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Lit la sauvegarde locale en distinguant absence de données, corruption et stockage bloqué.
 * En cas d'échec de validation, l'ancienne valeur brute est mise à l'abri sans écraser save-v1.
 */
export async function readSaveOutcome(): Promise<ReadSaveOutcome> {
  let database: Awaited<ReturnType<typeof db>>;
  let stored: unknown;
  try {
    database = await db();
    stored = await database.get(STORE, KEY);
  } catch {
    return { status: 'unavailable', save: emptySave() };
  }

  if (stored === undefined) {
    return { status: 'ok', save: emptySave() };
  }

  try {
    return { status: 'ok', save: normalizeSave(stored) };
  } catch {
    let backupSaved = false;
    try {
      await database.put(STORE, stored, CORRUPT_BACKUP_KEY);
      backupSaved = true;
    } catch {
      backupSaved = false;
    }
    return { status: 'corrupt', save: emptySave(), backupSaved };
  }
}

export async function readSave(): Promise<Save> {
  return (await readSaveOutcome()).save;
}

export async function writeSave(value: Save): Promise<void> {
  const save = normalizeSave(value);
  save.updatedAt = new Date().toISOString();
  await (await db()).put(STORE, save, KEY);
}

export async function exportSave(value: Save): Promise<void> {
  triggerJsonDownload(normalizeSave(value), 'echoes-companion-sauvegarde.json');
}

export async function exportCorruptBackup(): Promise<boolean> {
  try {
    const raw: unknown = await (await db()).get(STORE, CORRUPT_BACKUP_KEY);
    if (raw === undefined) return false;
    triggerJsonDownload(raw, 'echoes-companion-secours-brut.json');
    return true;
  } catch {
    return false;
  }
}

export async function importSave(file: File): Promise<Save> {
  const value: unknown = JSON.parse(await file.text());
  return normalizeSave(value);
}
