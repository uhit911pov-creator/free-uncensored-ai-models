import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowseSection, KindFilter, SortMode } from './components/BrowseSection';
import { CategoryDoors } from './components/CategoryDoors';
import { FollowGateModal } from './components/FollowGateModal';
import { FooterCta } from './components/FooterCta';
import { GlossarySection } from './components/GlossarySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModelSheetModal } from './components/ModelSheetModal';
import { PlaygroundsSection } from './components/PlaygroundsSection';
import { FL_DATA, KindTuple, ModelItem, ModelKind } from './data/models';

function buildHaystack(m: ModelItem): string {
  const hostsStr = (m.hosts || []).map((h) => `${h.h} ${h.id}`).join(' ');
  return [m.n, m.d, m.w, m.tag, m.sub, m.repo, m.prov, hostsStr]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function App() {
  const items = FL_DATA.items;
  const kinds = FL_DATA.kinds;

  const byId = useMemo(() => {
    const map: Record<string, ModelItem> = {};
    items.forEach((m) => {
      map[m.id] = m;
    });
    return map;
  }, [items]);

  const kindMap = useMemo(() => {
    const map = {} as Record<ModelKind, KindTuple>;
    kinds.forEach((k) => {
      map[k[0]] = k;
    });
    return map;
  }, [kinds]);

  // Support direct /<id>/ pathnames just like the original Vercel static pages
  useEffect(() => {
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
    if (slug && byId[slug] && !window.location.search.includes('stay')) {
      window.history.replaceState(null, '', `/#m/${slug}`);
    }
  }, [byId]);

  const [kind, setKind] = useState<KindFilter>('all');
  const [query, setQuery] = useState<string>('');
  const [gpu, setGpu] = useState<number>(0);
  const [sort, setSort] = useState<SortMode>('mine');

  const [activeId, setActiveId] = useState<string | null>(() => {
    const match = window.location.hash.match(/^#m\/([\w.-]+)$/);
    if (match && byId[match[1]]) return match[1];
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
    if (slug && byId[slug]) return slug;
    return null;
  });

  const openedHereRef = useRef<boolean>(false);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const [snackMsg, setSnackMsg] = useState<string>('');
  const [snackOn, setSnackOn] = useState<boolean>(false);
  const snackTimerRef = useRef<number | null>(null);

  const showSnack = useCallback((msg: string) => {
    setSnackMsg(msg);
    setSnackOn(true);
    if (snackTimerRef.current) window.clearTimeout(snackTimerRef.current);
    snackTimerRef.current = window.setTimeout(() => setSnackOn(false), 1600);
  }, []);

  const handleCopy = useCallback(
    (text: string) => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => showSnack('Copied'),
          () => showSnack('Long press to copy')
        );
      } else {
        showSnack('Long press to copy');
      }
    },
    [showSnack]
  );

  const filteredSortedItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visible = items.filter((m) => {
      if (kind !== 'all' && m.k !== kind) return false;
      if (gpu && m.k === 'local' && (m.vr ?? 0) > gpu) return false;
      if (q && buildHaystack(m).indexOf(q) < 0) return false;
      return true;
    });
    const list = visible.slice();
    if (sort === 'az') {
      list.sort((a, b) => a.n.localeCompare(b.n));
    } else if (sort === 'cheap') {
      list.sort((a, b) => {
        const pa = a.pin == null ? (a.k === 'hosted' ? 99 : -1) : a.pin;
        const pb = b.pin == null ? (b.k === 'hosted' ? 99 : -1) : b.pin;
        return pa - pb;
      });
    }
    return list;
  }, [items, kind, gpu, query, sort]);

  const orderedItems = useMemo(() => {
    const out: ModelItem[] = [];
    kinds.forEach((k) => {
      filteredSortedItems.forEach((m) => {
        if (m.k === k[0]) out.push(m);
      });
    });
    return out.length ? out : items;
  }, [kinds, filteredSortedItems, items]);

  const activeItem = activeId ? byId[activeId] ?? null : null;

  useEffect(() => {
    if (activeItem) {
      document.body.classList.add('lock');
      document.title =
        activeItem.id === 'gemini-desktop'
          ? 'Gemini Desktop: free on Mac | Free Uncensored Models'
          : `${activeItem.n}: free & uncensored | Free Uncensored Models`;
    } else {
      document.body.classList.remove('lock');
      document.title = FL_DATA.title;
    }
  }, [activeItem]);

  useEffect(() => {
    const onHashChange = () => {
      const mm = window.location.hash.match(/^#m\/([\w.-]+)$/);
      if (mm && byId[mm[1]]) {
        if (!activeId) lastFocusRef.current = document.activeElement as HTMLElement | null;
        setActiveId(mm[1]);
      } else {
        setActiveId(null);
        if (lastFocusRef.current && document.contains(lastFocusRef.current)) {
          lastFocusRef.current.focus({ preventScroll: true });
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [byId, activeId]);

  const openModel = useCallback((id: string) => {
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    openedHereRef.current = true;
    window.location.hash = `m/${id}`;
  }, []);

  const closeModel = useCallback(() => {
    if (!activeId) return;
    if (openedHereRef.current) {
      openedHereRef.current = false;
      window.history.back();
    } else {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
      setActiveId(null);
      if (lastFocusRef.current && document.contains(lastFocusRef.current)) {
        lastFocusRef.current.focus({ preventScroll: true });
      }
    }
  }, [activeId]);

  const stepModel = useCallback(
    (delta: number) => {
      if (!activeItem) return;
      let idx = orderedItems.findIndex((o) => o.id === activeItem.id);
      if (idx < 0) idx = 0;
      const next = orderedItems[(idx + delta + orderedItems.length) % orderedItems.length];
      window.history.replaceState(null, '', `#m/${next.id}`);
      setActiveId(next.id);
    },
    [activeItem, orderedItems]
  );

  const freeActiveCount = useMemo(
    () => items.filter((m) => Boolean(m.free)).length,
    [items]
  );

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#browse">
        Skip to the models
      </a>

      <Header
        onResetHome={(e) => {
          if (window.location.pathname === '/' && !window.location.hash) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      />

      <main>
        <HeroSection totalItems={items.length} freeActiveCount={freeActiveCount} />

        <CategoryDoors
          kinds={kinds}
          items={items}
          onSelectKind={(k) => setKind(k)}
        />

        <BrowseSection
          kinds={kinds}
          items={items}
          filteredSortedItems={filteredSortedItems}
          kind={kind}
          query={query}
          gpu={gpu}
          sort={sort}
          isModalOpen={Boolean(activeItem)}
          onChangeKind={setKind}
          onChangeQuery={setQuery}
          onChangeGpu={(val) => {
            setGpu(val);
            if (val > 0 && kind === 'all') {
              setKind('local');
            }
          }}
          onChangeSort={setSort}
          onOpenModel={openModel}
        />

        <PlaygroundsSection onCopy={handleCopy} />

        <GlossarySection />
      </main>

      <FooterCta />

      <ModelSheetModal
        item={activeItem}
        orderedItems={orderedItems}
        kindMap={kindMap}
        onClose={closeModel}
        onStep={stepModel}
        onCopy={handleCopy}
      />

      <FollowGateModal onUnlock={(h) => showSnack(`Access unlocked for ${h}`)} />

      <div className={`snack${snackOn ? ' on' : ''}`} id="snack" role="status">
        {snackMsg}
      </div>
    </MotionConfig>
  );
}

export default App;
