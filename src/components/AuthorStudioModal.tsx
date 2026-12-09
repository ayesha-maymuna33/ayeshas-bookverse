import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  Check,
  Edit3,
  Eye,
  EyeOff,
  LogOut,
  Mail,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { MOOD_SECTIONS, PoemLanguage, PoemMood } from '../data/poems';
import { auth, AUTHOR_ADMIN_EMAIL, googleProvider, isAuthorAdmin } from '../firebase';
import {
  CloudPoem,
  deletePoemFromCloud,
  deleteReaderNoteAsAdmin,
  fetchReaderNotesAsAdmin,
  PoemInput,
  ReaderNoteRecord,
  savePoemToCloud,
} from '../services/poemService';

interface AuthorStudioModalProps {
  open: boolean;
  user: User | null;
  poems: CloudPoem[];
  initialEditPoem?: CloudPoem | null;
  initialTab?: StudioTab;
  initialFeatured?: boolean;
  onClose: () => void;
  onRefreshPoems: () => Promise<void>;
  onNotify: (message: string) => void;
}

type StudioTab = 'compose' | 'manage' | 'notes';

const EMPTY_FORM: PoemInput = {
  title: '',
  language: 'Hinglish',
  mood: 'Ishq',
  lines: [''],
  transliteration: [],
  translation: '',
  note: '',
  status: 'published',
  featured: false,
};

export function AuthorStudioModal({
  open,
  user,
  poems,
  initialEditPoem,
  initialTab,
  initialFeatured = false,
  onClose,
  onRefreshPoems,
  onNotify,
}: AuthorStudioModalProps) {
  const [tab, setTab] = useState<StudioTab>('compose');
  const [editingPoem, setEditingPoem] = useState<CloudPoem | null>(null);
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState<PoemLanguage>('Hinglish');
  const [mood, setMood] = useState<PoemMood>('Ishq');
  const [note, setNote] = useState('');
  const [linesText, setLinesText] = useState('');
  const [translitText, setTranslitText] = useState('');
  const [translation, setTranslation] = useState('');
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [featured, setFeatured] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [notes, setNotes] = useState<ReaderNoteRecord[]>([]);
  const [loadingNotes, setLoadingNotes] = useState(false);

  const isAdmin = isAuthorAdmin(user);

  const populateForm = (poem: CloudPoem | null, defaultFeatured = false) => {
    setEditingPoem(poem);
    if (!poem) {
      setTitle(EMPTY_FORM.title);
      setLanguage(EMPTY_FORM.language);
      setMood(EMPTY_FORM.mood);
      setNote(EMPTY_FORM.note);
      setLinesText('');
      setTranslitText('');
      setTranslation('');
      setStatus('published');
      setFeatured(defaultFeatured);
    } else {
      setTitle(poem.title);
      setLanguage(poem.language);
      setMood(poem.mood);
      setNote(poem.note);
      setLinesText(poem.lines.join('\n'));
      setTranslitText(poem.transliteration ? poem.transliteration.join('\n') : '');
      setTranslation(poem.translation ?? '');
      setStatus(poem.status);
      setFeatured(poem.featured);
    }
    setError('');
  };

  useEffect(() => {
    if (!open) return;
    if (initialEditPoem) {
      populateForm(initialEditPoem);
      setTab('compose');
    } else {
      populateForm(null, initialFeatured);
      if (initialTab) {
        setTab(initialTab);
      }
    }
  }, [open, initialEditPoem, initialTab, initialFeatured]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isAdmin) return;
    let active = true;
    setLoadingNotes(true);
    fetchReaderNotesAsAdmin()
      .then((list) => {
        if (active) setNotes(list);
      })
      .catch(() => {
        if (active) onNotify('Unable to load audience notes');
      })
      .finally(() => {
        if (active) setLoadingNotes(false);
      });
    return () => {
      active = false;
    };
  }, [open, isAdmin, onNotify]);

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      onNotify('Signed in');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('unauthorized-domain')) {
        setError(
          'Google sign-in is not authorized for this domain yet. Open your published AI Studio app link, or add this domain (such as localhost) in Firebase Console → Authentication → Settings → Authorized domains.'
        );
      } else {
        setError(msg || 'Unable to complete Google sign-in.');
      }
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    onNotify('Signed out');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const lines = linesText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (!title.trim()) {
      setError('Please enter a title for the poem.');
      return;
    }
    if (lines.length === 0) {
      setError('Please write at least one line of poetry.');
      return;
    }

    const transliteration = translitText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      await savePoemToCloud(
        {
          id: editingPoem?.id,
          title,
          language,
          mood,
          lines,
          transliteration: transliteration.length > 0 ? transliteration : undefined,
          translation: translation.trim() || undefined,
          note: note.trim() || 'BookVerse Folio',
          status,
          featured,
        },
        Boolean(editingPoem?.isCloud)
      );
      await onRefreshPoems();
      onNotify(
        editingPoem
          ? `Updated "${title.trim()}"`
          : status === 'published'
            ? `Published "${title.trim()}" live`
            : `Saved draft "${title.trim()}"`
      );
      populateForm(null);
      setTab('manage');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save poem.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisibility = async (poem: CloudPoem) => {
    const nextStatus = poem.status === 'published' ? 'draft' : 'published';
    try {
      await savePoemToCloud(
        {
          id: poem.id,
          title: poem.title,
          language: poem.language,
          mood: poem.mood,
          lines: poem.lines,
          transliteration: poem.transliteration,
          translation: poem.translation,
          note: poem.note,
          status: nextStatus,
          featured: poem.featured,
        },
        poem.isCloud
      );
      await onRefreshPoems();
      onNotify(
        nextStatus === 'published'
          ? `"${poem.title}" is now public`
          : `"${poem.title}" moved to drafts`
      );
    } catch {
      onNotify('Unable to update visibility');
    }
  };

  const handleDeletePoem = async (poem: CloudPoem) => {
    if (!poem.isCloud) {
      await handleToggleVisibility(poem);
      return;
    }
    try {
      await deletePoemFromCloud(poem.id);
      await onRefreshPoems();
      onNotify(`Removed "${poem.title}"`);
    } catch {
      onNotify('Unable to delete poem');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      await deleteReaderNoteAsAdmin(noteId);
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      onNotify('Note removed');
    } catch {
      onNotify('Unable to delete note');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A24]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#FBF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4DDD3] bg-white px-6 py-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E2A4B]">
              Live Publishing
            </p>
            <h2
              id="studio-title"
              className="font-editorial text-2xl font-medium text-[#1F1A24]"
            >
              Author Studio
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E4DDD3] bg-[#FBF8F3] px-3 text-xs font-medium text-[#5E5466] transition-colors hover:text-[#1F1A24]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Author Studio"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DDD3] bg-white text-[#1F1A24] transition-colors hover:bg-[#F3EDE4]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="mx-auto max-w-md rounded-xl border border-[#E4DDD3] bg-white p-8 text-center">
              <h3 className="font-editorial text-2xl font-medium text-[#1F1A24]">
                Sign in to publish new poetry
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5466]">
                Sign in with your Google account ({AUTHOR_ADMIN_EMAIL}) to write,
                edit, or manage verses live—even after sharing your site on LinkedIn.
              </p>
              {error && (
                <p role="alert" className="mt-4 text-xs font-medium text-[#9E2A4B]">
                  {error}
                </p>
              )}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#9E2A4B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7E1F3A]"
              >
                <span>Continue with Google</span>
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="mx-auto max-w-md rounded-xl border border-[#E4DDD3] bg-white p-8 text-center">
              <h3 className="font-editorial text-2xl font-medium text-[#1F1A24]">
                Reader account signed in
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5466]">
                Signed in as <span className="font-medium text-[#1F1A24]">{user.email}</span>.
                Publishing is restricted to the site author ({AUTHOR_ADMIN_EMAIL}).
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-6 inline-flex h-10 items-center rounded-md border border-[#D8CFC3] bg-white px-5 text-xs font-semibold text-[#1F1A24] hover:bg-[#F3EDE4]"
              >
                Switch Account
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD3] pb-4">
                <div className="inline-flex items-center gap-1 rounded-lg bg-[#F3EDE4] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('compose');
                      if (!editingPoem) populateForm(null);
                    }}
                    className={`h-8 rounded-md px-3.5 text-xs font-semibold transition-colors ${
                      tab === 'compose'
                        ? 'bg-white text-[#1F1A24] shadow-xs'
                        : 'text-[#5E5466] hover:text-[#1F1A24]'
                    }`}
                  >
                    {editingPoem ? 'Edit Verse' : 'Write New Verse'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('manage')}
                    className={`h-8 rounded-md px-3.5 text-xs font-semibold transition-colors ${
                      tab === 'manage'
                        ? 'bg-white text-[#1F1A24] shadow-xs'
                        : 'text-[#5E5466] hover:text-[#1F1A24]'
                    }`}
                  >
                    Manage ({poems.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('notes')}
                    className={`h-8 rounded-md px-3.5 text-xs font-semibold transition-colors ${
                      tab === 'notes'
                        ? 'bg-white text-[#1F1A24] shadow-xs'
                        : 'text-[#5E5466] hover:text-[#1F1A24]'
                    }`}
                  >
                    Audience Notes ({notes.length})
                  </button>
                </div>

                {tab === 'manage' && (
                  <button
                    type="button"
                    onClick={() => {
                      populateForm(null);
                      setTab('compose');
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#9E2A4B] px-3.5 text-xs font-semibold text-white hover:bg-[#7E1F3A]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>New Verse</span>
                  </button>
                )}
              </div>

              {tab === 'compose' && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="poem-title"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Title
                      </label>
                      <input
                        id="poem-title"
                        type="text"
                        required
                        maxLength={120}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Chaand aur Khamoshi"
                        className="mt-1.5 h-10 w-full rounded-md border border-[#E4DDD3] bg-white px-3.5 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="poem-note"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Folio Caption
                      </label>
                      <input
                        id="poem-note"
                        type="text"
                        maxLength={120}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="e.g. Midnight Notebook"
                        className="mt-1.5 h-10 w-full rounded-md border border-[#E4DDD3] bg-white px-3.5 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="poem-language"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Language
                      </label>
                      <select
                        id="poem-language"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value as PoemLanguage)}
                        className="mt-1.5 h-10 w-full rounded-md border border-[#E4DDD3] bg-white px-3 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      >
                        <option value="Bangla">Bangla</option>
                        <option value="Hinglish">Hinglish</option>
                        <option value="English">English</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="poem-mood"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Mood
                      </label>
                      <select
                        id="poem-mood"
                        value={mood}
                        onChange={(e) => setMood(e.target.value as PoemMood)}
                        className="mt-1.5 h-10 w-full rounded-md border border-[#E4DDD3] bg-white px-3 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      >
                        <option value="Ishq">Ishq</option>
                        <option value="Zindagi">Zindagi</option>
                        <option value="Dard">Dard</option>
                        <option value="Hope">Hope</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="poem-status"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Visibility
                      </label>
                      <select
                        id="poem-status"
                        value={status}
                        onChange={(e) =>
                          setStatus(e.target.value as 'published' | 'draft')
                        }
                        className="mt-1.5 h-10 w-full rounded-md border border-[#E4DDD3] bg-white px-3 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      >
                        <option value="published">Published (Live)</option>
                        <option value="draft">Draft (Only You)</option>
                      </select>
                    </div>
                  </div>

                  {(() => {
                    const activeBackdrop =
                      MOOD_SECTIONS.find((m) => m.mood === mood) ?? MOOD_SECTIONS[0];
                    return (
                      <div className="flex items-center gap-3.5 rounded-lg border border-[#E4DDD3] bg-white p-2.5">
                        <img
                          src={activeBackdrop.image}
                          alt={activeBackdrop.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-12 w-20 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#1F1A24]">
                            Automatic Background Photo · {activeBackdrop.title}
                          </p>
                          <p className="truncate text-xs text-[#5E5466]">
                            Every verse added in {mood} automatically keeps this section backdrop.
                          </p>
                        </div>
                      </div>
                    );
                  })()}

                  <div>
                    <label
                      htmlFor="poem-lines"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                    >
                      Poetry Lines (one line per row)
                    </label>
                    <textarea
                      id="poem-lines"
                      rows={4}
                      required
                      value={linesText}
                      onChange={(e) => setLinesText(e.target.value)}
                      placeholder="Write your couplet or stanza here..."
                      className="mt-1.5 w-full rounded-md border border-[#E4DDD3] bg-white p-3.5 text-sm leading-relaxed text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="poem-translit"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Romanized Transliteration (optional)
                      </label>
                      <textarea
                        id="poem-translit"
                        rows={3}
                        value={translitText}
                        onChange={(e) => setTranslitText(e.target.value)}
                        placeholder="Optional phonetic lines for readers..."
                        className="mt-1.5 w-full rounded-md border border-[#E4DDD3] bg-white p-3 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="poem-translation"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        English Rendering (optional)
                      </label>
                      <textarea
                        id="poem-translation"
                        rows={3}
                        maxLength={1200}
                        value={translation}
                        onChange={(e) => setTranslation(e.target.value)}
                        placeholder="Optional English meaning..."
                        className="mt-1.5 w-full rounded-md border border-[#E4DDD3] bg-white p-3 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 pt-1 text-xs font-medium text-[#1F1A24]">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="h-4 w-4 accent-[#9E2A4B]"
                    />
                    <span>Feature in Shayari of the Day rotation</span>
                  </label>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#9E2A4B]">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-3 border-t border-[#E4DDD3] pt-4">
                    {editingPoem && (
                      <button
                        type="button"
                        onClick={() => populateForm(null)}
                        className="inline-flex h-10 items-center rounded-md border border-[#D8CFC3] bg-white px-4 text-xs font-semibold text-[#5E5466] hover:text-[#1F1A24]"
                      >
                        Cancel Edit
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-[#9E2A4B] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#7E1F3A] disabled:opacity-60"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {saving
                          ? 'Saving...'
                          : editingPoem
                            ? 'Save Changes'
                            : status === 'published'
                              ? 'Publish Live'
                              : 'Save Draft'}
                      </span>
                    </button>
                  </div>
                </form>
              )}

              {tab === 'manage' && (
                <div className="space-y-3">
                  {poems.map((poem) => (
                    <div
                      key={poem.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[#E4DDD3] bg-white p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5466]">
                          <span className="font-semibold text-[#9E2A4B]">
                            {poem.language}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{poem.mood}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {poem.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                          {poem.featured && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#7E1F3A]">Featured</span>
                            </>
                          )}
                        </div>
                        <h3 className="font-editorial truncate mt-1 text-lg font-medium text-[#1F1A24]">
                          {poem.title}
                        </h3>
                        <p className="truncate text-xs text-[#5E5466]">
                          {poem.lines[0]}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            populateForm(poem);
                            setTab('compose');
                          }}
                          aria-label={`Edit ${poem.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DDD3] text-[#1F1A24] hover:bg-[#F3EDE4]"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleVisibility(poem)}
                          aria-label={
                            poem.status === 'published'
                              ? `Hide ${poem.title}`
                              : `Publish ${poem.title}`
                          }
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DDD3] text-[#1F1A24] hover:bg-[#F3EDE4]"
                        >
                          {poem.status === 'published' ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-[#8A7F91]" />
                          )}
                        </button>
                        {poem.isCloud && (
                          <button
                            type="button"
                            onClick={() => handleDeletePoem(poem)}
                            aria-label={`Delete ${poem.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DDD3] text-[#5E5466] hover:bg-[#F3EDE4] hover:text-[#9E2A4B]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'notes' && (
                <div className="space-y-3">
                  {loadingNotes ? (
                    <p className="py-8 text-center text-sm text-[#5E5466]">
                      Loading reader notes...
                    </p>
                  ) : notes.length === 0 ? (
                    <div className="rounded-xl border border-[#E4DDD3] bg-white p-8 text-center">
                      <Mail className="mx-auto h-7 w-7 text-[#8A7F91]" aria-hidden="true" />
                      <p className="font-editorial mt-3 text-xl text-[#1F1A24]">
                        No reader notes yet.
                      </p>
                      <p className="mt-1 text-xs text-[#5E5466]">
                        Notes sent via the Contact form will appear here for you.
                      </p>
                    </div>
                  ) : (
                    notes.map((n) => (
                      <div
                        key={n.id}
                        className="rounded-xl border border-[#E4DDD3] bg-white p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-[#1F1A24]">
                              {n.name}
                            </p>
                            <p className="text-xs text-[#5E5466]">
                              {n.email} · Favourite: {n.favoriteLanguage}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(n.id)}
                            aria-label={`Delete note from ${n.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5E5466] hover:bg-[#F3EDE4] hover:text-[#9E2A4B]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#1F1A24]">
                          {n.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
