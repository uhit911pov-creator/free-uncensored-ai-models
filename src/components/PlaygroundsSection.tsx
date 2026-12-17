import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { LAB_CATEGORIES, LabCategory, PLAYGROUNDS } from '../data/playgrounds';

interface PlaygroundsSectionProps {
  onCopy: (text: string) => void;
}

export const PlaygroundsSection: React.FC<PlaygroundsSectionProps> = ({ onCopy }) => {
  const [activeCat, setActiveCat] = useState<LabCategory>('all');

  const filtered = useMemo(() => {
    if (activeCat === 'all') return PLAYGROUNDS;
    return PLAYGROUNDS.filter((item) => item.category === activeCat);
  }, [activeCat]);

  const countFor = (cat: LabCategory) =>
    cat === 'all' ? PLAYGROUNDS.length : PLAYGROUNDS.filter((i) => i.category === cat).length;

  return (
    <section className="sec labs-sec" id="playgrounds">
      <div className="wrap">
        <div className="labs-layout">
          <aside className="labs-aside">
            <span className="eyebrow">Free Test Labs</span>
            <h2>Where to test &amp; run for $0</h2>
            <p className="sec-p">
              Separate directory of live playgrounds, anonymous endpoints, image sandboxes, and
              4 GB VRAM local runners where you can test these models right now without paying.
            </p>

            <div className="chips labs-chips" role="group" aria-label="Filter test labs">
              {LAB_CATEGORIES.map((cat) => (
                <motion.button
                  key={cat.id}
                  type="button"
                  className="chip"
                  aria-pressed={activeCat === cat.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCat(cat.id)}
                >
                  {activeCat === cat.id && (
                    <motion.span
                      className="chip-pill"
                      layoutId="labPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="chip-txt">
                    {cat.label}
                    <em>{countFor(cat.id)}</em>
                  </span>
                </motion.button>
              ))}
            </div>
          </aside>

          <div className="labs-grid">
            {filtered.map((item, idx) => (
              <motion.article
                key={item.id}
                className={`lab-card k-${item.category}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.28, delay: (idx % 3) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className="lab-head">
                  <span
                    className={`lab-badge${
                      item.access === 'NO LOGIN'
                        ? ' is-nologin'
                        : item.access.includes('FREE') || item.access.includes('LOCAL')
                          ? ' is-free'
                          : ''
                    }`}
                  >
                    {item.access}
                  </span>
                  <span className="lab-cens">{item.censorship}</span>
                </div>

                <div className="lab-body">
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <div className="lab-best">
                    <span>Best for:</span> {item.bestFor}
                  </div>
                </div>

                <div className="lab-actions">
                  <a
                    className="btn accent sm"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open &amp; test {'\u2197'}
                  </a>
                  {item.copyValue && (
                    <button
                      type="button"
                      className="btn sm ghost"
                      onClick={() => onCopy(item.copyValue!)}
                    >
                      {item.copyLabel ?? 'Copy'}
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
