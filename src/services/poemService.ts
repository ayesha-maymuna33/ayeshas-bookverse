import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { Poem, PoemLanguage, PoemMood } from '../data/poems';
import { auth, db, handleFirestoreError, isAuthorAdmin, OperationType } from '../firebase';

export interface CloudPoem extends Poem {
  status: 'published' | 'draft';
  featured: boolean;
  authorId?: string;
  isCloud: boolean;
  createdAtMs?: number;
}

export interface PoemInput {
  id?: string;
  title: string;
  language: PoemLanguage;
  mood: PoemMood;
  lines: string[];
  transliteration?: string[];
  translation?: string;
  note: string;
  status: 'published' | 'draft';
  featured: boolean;
}

export interface ReaderNoteRecord {
  id: string;
  name: string;
  email: string;
  favoriteLanguage: PoemLanguage;
  message: string;
  senderUid?: string;
  createdAtMs: number;
}

function sanitizeId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `verse-${Date.now()}`;
}

function sanitizeLines(lines: string[]): string[] {
  return lines
    .map((line) => line.trim().slice(0, 300))
    .filter((line) => line.length > 0)
    .slice(0, 40);
}

function isAllowedLanguage(val: unknown): val is PoemLanguage {
  return val === 'Bangla' || val === 'Hinglish' || val === 'English';
}

function normalizeMood(val: unknown): PoemMood {
  if (val === 'Ishq' || val === 'Zindagi' || val === 'Dard' || val === 'Hope') {
    return val;
  }
  return 'Ishq';
}

function mapDocToPoem(id: string, data: Record<string, unknown>): CloudPoem | null {
  if (!isAllowedLanguage(data.language)) {
    return null;
  }
  const created = data.createdAt;
  const createdAtMs =
    created instanceof Timestamp ? created.toMillis() : Date.now();

  return {
    id,
    title: typeof data.title === 'string' ? data.title : 'Untitled',
    language: data.language,
    mood: normalizeMood(data.mood),
    lines: Array.isArray(data.lines)
      ? data.lines.filter((x): x is string => typeof x === 'string')
      : [],
    transliteration: Array.isArray(data.transliteration)
      ? data.transliteration.filter((x): x is string => typeof x === 'string')
      : undefined,
    translation: typeof data.translation === 'string' ? data.translation : undefined,
    note: typeof data.note === 'string' ? data.note : 'Notebook',
    status: data.status === 'draft' ? 'draft' : 'published',
    featured: Boolean(data.featured),
    authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
    isCloud: true,
    createdAtMs,
  };
}

export async function fetchPublicPoems(): Promise<CloudPoem[]> {
  const path = 'poems';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToPoem(d.id, d.data() as Record<string, unknown>))
      .filter((p): p is CloudPoem => p !== null)
      .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllPoemsAsAdmin(): Promise<CloudPoem[]> {
  const path = 'poems';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToPoem(d.id, d.data() as Record<string, unknown>))
      .filter((p): p is CloudPoem => p !== null)
      .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePoemToCloud(
  input: PoemInput,
  existingCloudDoc: boolean
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid || !isAuthorAdmin(auth.currentUser)) {
    throw new Error('Only the verified author can add or modify shayari.');
  }

  const lines = sanitizeLines(input.lines);
  if (lines.length === 0) {
    throw new Error('Please enter at least one line of poetry.');
  }

  const transliteration = input.transliteration
    ? sanitizeLines(input.transliteration)
    : [];
  const translation = input.translation?.trim().slice(0, 1200) ?? '';
  const title = input.title.trim().slice(0, 120);
  const note = (input.note.trim() || 'BookVerse Folio').slice(0, 120);

  if (!title) {
    throw new Error('Please enter a title for your verse.');
  }

  const docId = input.id
    ? sanitizeId(input.id)
    : sanitizeId(`${input.language}-${input.mood}-${Date.now()}`);
  const path = `poems/${docId}`;

  const payload: Record<string, unknown> = {
    title,
    language: input.language,
    mood: input.mood,
    lines,
    note,
    status: input.status,
    featured: input.featured,
    updatedAt: serverTimestamp(),
  };

  if (transliteration.length > 0) {
    payload.transliteration = transliteration;
  }
  if (translation.length > 0) {
    payload.translation = translation;
  }

  try {
    if (existingCloudDoc) {
      await updateDoc(doc(db, 'poems', docId), payload);
    } else {
      await setDoc(doc(db, 'poems', docId), {
        ...payload,
        authorId: uid,
        createdAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingCloudDoc ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function deletePoemFromCloud(poemId: string): Promise<void> {
  if (!isAuthorAdmin(auth.currentUser)) {
    throw new Error('Only the verified author can delete shayari.');
  }
  const path = `poems/${poemId}`;
  try {
    await deleteDoc(doc(db, 'poems', poemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitReaderNote(input: {
  name: string;
  email: string;
  favoriteLanguage: PoemLanguage;
  message: string;
}): Promise<void> {
  const randomTag = Math.random().toString(36).slice(2, 8);
  const noteId = sanitizeId(`note-${Date.now()}-${randomTag}`);
  const path = `notes/${noteId}`;

  try {
    await setDoc(doc(db, 'notes', noteId), {
      name: input.name.trim().slice(0, 100),
      email: input.email.trim().slice(0, 160),
      favoriteLanguage: input.favoriteLanguage,
      message: input.message.trim().slice(0, 2000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchReaderNotesAsAdmin(): Promise<ReaderNoteRecord[]> {
  if (!isAuthorAdmin(auth.currentUser)) {
    return [];
  }
  const path = 'notes';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const created = data.createdAt;
        return {
          id: d.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          favoriteLanguage: isAllowedLanguage(data.favoriteLanguage)
            ? data.favoriteLanguage
            : 'Hinglish',
          message: String(data.message ?? ''),
          senderUid: String(data.senderUid ?? ''),
          createdAtMs:
            created instanceof Timestamp ? created.toMillis() : Date.now(),
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteReaderNoteAsAdmin(noteId: string): Promise<void> {
  if (!isAuthorAdmin(auth.currentUser)) {
    throw new Error('Only the verified author can delete audience notes.');
  }
  const path = `notes/${noteId}`;
  try {
    await deleteDoc(doc(db, 'notes', noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
