import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GPU_TIERS, KindTuple, ModelItem, ModelKind } from '../data/models';
import { PLAYGROUNDS } from '../data/playgrounds';
import { SearchIcon } from './Icons';
import { ModelCard } from './ModelCard';

export type SortMode = 'mine' | 'cheap' | 'az';
export type KindFilter = 'all' | ModelKind;

interface BrowseSectionProps {
  kinds: KindTuple[];
  items: ModelItem[];
  filteredSortedItems: ModelItem[];
  kind: KindFilter;
  query: string;
  gpu: number;
  sort: SortMode;
  isModalOpen: boolean;
  onChangeKind: (k: KindFilter) => void;
  onChangeQuery: (q: string) => void;
  onChangeGpu: (g: number) => void;
  onChangeSort: (s: SortMode) => void;
  onOpenModel: (id: string) => void;
}

export const BrowseSection: React.FC<BrowseSectionProps> = ({
  kinds,
  items,
  filteredSortedItems,
  kind,
  query,
  gpu,
  sort,
  isModalOpen,
  onChangeKind,
  onChangeQuery,
  onChangeGpu,
  onChangeSort,
  onOpenModel,
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        !isModalOpen &&
        e.key === '/' &&
        document.activeElement !== searchInputRef.current &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const kindMap = kinds.reduce((acc, k) => {
    acc[k[0]] = k;
    return acc;
  }, {} as Record<ModelKind, KindTuple>);

  const totalByKind = (k: KindFilter) =>
    items.filter((m) => k === 'all' || m.k === k).length;

  const chipList: [KindFilter, string][] = [
    ['all', 'All'],
    ...kinds.map((k): [KindFilter, string] => [k[0], k[1]]),
  ];

  const showGpuRow = kind === 'all' || kind === 'local';
  const trimmedQuery = query.trim();

  return (
    <section className="sec" id="browse">
      <div className="wrap">
        <div className="browse-layout">
          <aside className="browse-aside">
            <span className="eyebrow">The list</span>
            <h2>Every pick</h2>
            <p className="sec-p">
              Tap any card for prices, limits, model IDs and copy-paste setup. Set your GPU and
              models that won&apos;t fit get hidden.
            </p>

            <div className="tools">
              <div className="search">
                <SearchIcon />
                <label className="vh" htmlFor="q">
                  Search
                </label>
                <input
                  ref={searchInputRef}
                  id="q"
                  type="search"
                  placeholder="Search models, hosts, tags"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(e) => onChangeQuery(e.target.value)}
                />
                <button
                  id="qx"
                  type="button"
                  aria-label="Clear search"
                  hidden={!query}
                  onClick={() => {
                    onChangeQuery('');
                    searchInputRef.current?.focus();
                  }}
                >
                  &times;
                </button>
              </div>

              <div className="chips" id="kinds" role="group" aria-label="Filter by type">
                {chipList.map(([k, label]) => (
                  <motion.button
                    key={k}
                    className="chip"
                    type="button"
                    data-k={k}
                    aria-pressed={kind === k}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onChangeKind(k)}
                  >
                    {kind === k && (
                      <motion.span
                        className="chip-pill"
                        layoutId="kindPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="chip-txt">
                      {label}
                      <em>{totalByKind(k)}</em>
                    </span>
                  </motion.button>
                ))}
                <motion.button
                  className="chip"
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    const el = document.getElementById('playgrounds');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span className="chip-txt">
                    Free Test Labs
                    <em>{PLAYGROUNDS.length}</em>
                  </span>
                </motion.button>
              </div>

              <div className="row2" id="gpuRow" hidden={!showGpuRow}>
                <span className="lbl">My GPU</span>
                <div className="gpu" id="gpus" role="group" aria-label="GPU memory, local models">
                  {GPU_TIERS.map(([val, label]) => (
                    <motion.button
                      key={val}
                      className="chip"
                      type="button"
                      data-g={val}
                      aria-pressed={gpu === val}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onChangeGpu(val)}
                    >
                      {gpu === val && (
                        <motion.span
                          className="chip-pill"
                          layoutId="gpuPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="chip-txt">{label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="row2">
                <span className="lbl">Sort</span>
                <label className="vh" htmlFor="sort">
                  Sort
                </label>
                <select
                  className="sort"
                  id="sort"
                  value={sort}
                  onChange={(e) => onChangeSort(e.target.value as SortMode)}
                >
                  <option value="mine">Grouped</option>
                  <option value="cheap">Cheapest first</option>
                  <option value="az">A to Z</option>
                </select>
              </div>
            </div>
          </aside>

          <div id="list">
          {filteredSortedItems.length === 0 ? (
            <div className="empty">
              Nothing matches. Try a shorter search or a bigger GPU.
            </div>
          ) : (
            kinds.map(([kKey, kLabel, kDesc]) => {
              const groupItems = filteredSortedItems.filter((m) => m.k === kKey);
              if (groupItems.length === 0) return null;

              const curr = groupItems.filter((m) => !m.old);
              const olds = groupItems.filter((m) => Boolean(m.old));

              let groupBody: React.ReactNode = null;

              if (kKey === 'local' && sort === 'mine') {
                const tiers: string[] = [];
                curr
                  .slice()
                  .sort((a, b) => (a.vr ?? 0) - (b.vr ?? 0))
                  .forEach((m) => {
                    if (!tiers.includes(m.tag)) tiers.push(m.tag);
                  });
                groupBody = tiers.map((tier) => (
                  <React.Fragment key={tier}>
                    <div className="sub-h">
                      {tier === 'Server' ? 'Server, 220 GB+' : `${tier} GPU`}
                    </div>
                    <div className="grid">
                      {curr
                        .filter((m) => m.tag === tier)
                        .map((m) => (
                          <ModelCard key={m.id} item={m} kindMap={kindMap} onOpen={onOpenModel} />
                        ))}
                    </div>
                  </React.Fragment>
                ));
              } else if (kKey === 'hosted' && sort === 'mine') {
                const hs = curr.slice().sort((a, b) => (a.pin ?? 0) - (b.pin ?? 0));
                const provs: string[] = [];
                hs.forEach((m) => {
                  if (m.prov && !provs.includes(m.prov)) provs.push(m.prov);
                });
                groupBody = provs.map((prov) => (
                  <React.Fragment key={prov}>
                    <div className="sub-h">Cheapest on {prov}, low to high</div>
                    <div className="grid">
                      {hs
                        .filter((m) => m.prov === prov)
                        .map((m) => (
                          <ModelCard key={m.id} item={m} kindMap={kindMap} onOpen={onOpenModel} />
                        ))}
                    </div>
                  </React.Fragment>
                ));
              } else if (curr.length > 0) {
                groupBody = (
                  <div className="grid">
                    {curr.map((m) => (
                      <ModelCard key={m.id} item={m} kindMap={kindMap} onOpen={onOpenModel} />
                    ))}
                  </div>
                );
              }

              return (
                <section key={kKey} className="group" aria-label={kLabel}>
                  <div className="group-h">
                    <span className={`dot k-${kKey}`}></span>
                    <h3>{kLabel}</h3>
                    <span>{kDesc}</span>
                  </div>
                  {groupBody}
                  {olds.length > 0 && (
                    <details className="older" open={Boolean(trimmedQuery) || curr.length === 0}>
                      <summary>Older picks that still work ({olds.length})</summary>
                      <div className="grid">
                        {olds.map((m) => (
                          <ModelCard key={m.id} item={m} kindMap={kindMap} onOpen={onOpenModel} />
                        ))}
                      </div>
                    </details>
                  )}
                </section>
              );
            })
          )}
          </div>
        </div>
      </div>
    </section>
  );
};
