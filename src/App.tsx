import { onAuthStateChanged, User } from 'firebase/auth';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AnthologySection } from './components/AnthologySection';
import { AuthorStudioModal } from './components/AuthorStudioModal';
import { ContactSection } from './components/ContactSection';
import { DailyShayari } from './components/DailyShayari';
import { FeelingLettersSection } from './components/FeelingLettersSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PoemModal } from './components/PoemModal';
import { SavedDrawer } from './components/SavedDrawer';
import { Toast } from './components/Toast';
import { DAILY_VERSES, Poem, PoemLanguage, PoemMood, POEMS } from './data/poems';
import { auth, isAuthorAdmin } from './firebase';
import {
  CloudPoem,
  fetchAllPoemsAsAdmin,
  fetchPublicPoems,
} from './services/poemService';

const STORAGE_KEY = 'ayesha_bookverse_saved_v1';

function loadSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudPoems, setCloudPoems] = useState<CloudPoem[]>([]);

  const [selectedMood, setSelectedMood] = useState<'all' | PoemMood>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<'all' | PoemLanguage>('Hinglish');
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);
  const [activePoem, setActivePoem] = useState<Poem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioEditPoem, setStudioEditPoem] = useState<CloudPoem | null>(null);
  const [studioTab, setStudioTab] = useState<'compose' | 'manage' | 'notes'>('compose');
  const [studioDefaultFeatured, setStudioDefaultFeatured] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isAuthor = isAuthorAdmin(user);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const refreshPoems = useCallback(async () => {
    try {
      const list = isAuthorAdmin(auth.currentUser)
        ? await fetchAllPoemsAsAdmin()
        : await fetchPublicPoems();
      setCloudPoems(list);
    } catch {
      // Keep starter poems visible if offline or restricted
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    void refreshPoems();
  }, [authReady, isAuthor, refreshPoems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [savedIds]);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const mergedPoems = useMemo<CloudPoem[]>(() => {
    const cloudById = new Map(cloudPoems.map((p) => [p.id, p]));
    const dailyIdSet = new Set(DAILY_VERSES.map((dv) => dv.id));
    const newCloudOnly = cloudPoems.filter(
      (cp) => !POEMS.some((sp) => sp.id === cp.id) && !dailyIdSet.has(cp.id)
    );
    const mergedStarters: CloudPoem[] = POEMS.map((sp) => {
      const override = cloudById.get(sp.id);
      if (override) return override;
      return {
        ...sp,
        status: 'published',
        featured: false,
        isCloud: false,
      };
    });

    const combined = [...newCloudOnly, ...mergedStarters];
    return isAuthor
      ? combined
      : combined.filter((p) => p.status === 'published');
  }, [cloudPoems, isAuthor]);

  const mergedDailyBase = useMemo<CloudPoem[]>(() => {
    const cloudById = new Map(cloudPoems.map((p) => [p.id, p]));
    return DAILY_VERSES.map((dv) => {
      const override = cloudById.get(dv.id);
      if (override) return override;
      return {
        ...dv,
        status: 'published',
        featured: true,
        isCloud: false,
      };
    });
  }, [cloudPoems]);

  const featuredDailyVerses = useMemo<CloudPoem[]>(() => {
    const featuredFromAnthology = mergedPoems.filter(
      (p) => p.featured && (isAuthor || p.status === 'published')
    );
    const featuredFromDaily = mergedDailyBase.filter(
      (p) => p.featured && (isAuthor || p.status === 'published')
    );
    const combined = [...featuredFromAnthology, ...featuredFromDaily];
    if (selectedLanguage === 'all') {
      return combined;
    }
    const languageMatched = combined.filter((p) => p.language === selectedLanguage);
    return languageMatched.length > 0 ? languageMatched : combined;
  }, [mergedPoems, mergedDailyBase, isAuthor, selectedLanguage]);

  const allEditablePoems = useMemo<CloudPoem[]>(() => {
    return [...mergedDailyBase, ...mergedPoems];
  }, [mergedDailyBase, mergedPoems]);

  const modalPoems = useMemo<CloudPoem[]>(() => {
    const scoped =
      selectedLanguage === 'all'
        ? mergedPoems
        : mergedPoems.filter((p) => p.language === selectedLanguage);
    if (activePoem && !scoped.some((p) => p.id === activePoem.id)) {
      return mergedPoems;
    }
    return scoped;
  }, [mergedPoems, selectedLanguage, activePoem]);

  const toggleSave = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        notify(exists ? 'Removed from saved verses' : 'Saved to your reading notebook');
        return next;
      });
    },
    [notify]
  );

  const clearSaved = useCallback(() => {
    setSavedIds([]);
    notify('Cleared saved collection');
  }, [notify]);

  const scrollToAnthology = useCallback(() => {
    const el = document.getElementById('shayari');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const openStudioNew = useCallback(() => {
    setStudioEditPoem(null);
    setStudioDefaultFeatured(false);
    setStudioTab('compose');
    setStudioOpen(true);
  }, []);

  const openStudioNewFeatured = useCallback(() => {
    setStudioEditPoem(null);
    setStudioDefaultFeatured(true);
    setStudioTab('compose');
    setStudioOpen(true);
  }, []);

  const openStudioEdit = useCallback((poem: CloudPoem) => {
    setStudioEditPoem(poem);
    setStudioDefaultFeatured(poem.featured);
    setStudioTab('compose');
    setStudioOpen(true);
  }, []);

  const openStudioInbox = useCallback(() => {
    setStudioEditPoem(null);
    setStudioDefaultFeatured(false);
    setStudioTab('notes');
    setStudioOpen(true);
  }, []);

  const savedPoems = mergedPoems.filter((p) => savedIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1F1A24]">
      <Header savedCount={savedIds.length} onOpenSaved={() => setDrawerOpen(true)} />

      <main>
        <Hero
          totalPoems={mergedPoems.length}
          savedCount={savedIds.length}
          onExplore={scrollToAnthology}
        />

        <DailyShayari
          verses={featuredDailyVerses}
          isAuthor={isAuthor}
          onEditVerse={openStudioEdit}
          onAddFeatured={openStudioNewFeatured}
          onNotify={notify}
        />

        <AnthologySection
          poems={mergedPoems}
          isAuthor={isAuthor}
          selectedMood={selectedMood}
          selectedLanguage={selectedLanguage}
          onSelectMood={setSelectedMood}
          onSelectLanguage={setSelectedLanguage}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onOpenPoem={(poem) => setActivePoem(poem)}
          onNewPoem={openStudioNew}
          onEditPoem={openStudioEdit}
          onNotify={notify}
        />

        <FeelingLettersSection
          poems={mergedPoems}
          selectedLanguage={selectedLanguage}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onOpenPoem={(poem) => setActivePoem(poem)}
          onNotify={notify}
        />

        <AboutSection isAuthor={isAuthor} onOpenStudio={openStudioNew} />

        <ContactSection
          user={user}
          isAuthor={isAuthor}
          onOpenInbox={openStudioInbox}
          onNotify={notify}
        />
      </main>

      <Footer onOpenStudio={openStudioNew} />

      <PoemModal
        poem={activePoem}
        poems={modalPoems}
        isSaved={activePoem ? savedIds.includes(activePoem.id) : false}
        onClose={() => setActivePoem(null)}
        onSelectPoem={(poem) => setActivePoem(poem)}
        onToggleSave={toggleSave}
        onNotify={notify}
      />

      <SavedDrawer
        open={drawerOpen}
        savedPoems={savedPoems}
        onClose={() => setDrawerOpen(false)}
        onRemove={toggleSave}
        onClearAll={clearSaved}
        onOpenPoem={(poem) => setActivePoem(poem)}
        onNotify={notify}
      />

      <AuthorStudioModal
        open={studioOpen}
        user={user}
        poems={allEditablePoems}
        initialEditPoem={studioEditPoem}
        initialTab={studioTab}
        initialFeatured={studioDefaultFeatured}
        onClose={() => setStudioOpen(false)}
        onRefreshPoems={refreshPoems}
        onNotify={notify}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
