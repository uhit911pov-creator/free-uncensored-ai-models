import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AVATAR_URL, FOLLOW_URL, HANDLE, KindTuple, ModelItem, ModelKind } from '../data/models';

interface ModelSheetModalProps {
  item: ModelItem | null;
  orderedItems: ModelItem[];
  kindMap: Record<ModelKind, KindTuple>;
  onClose: () => void;
  onStep: (delta: number) => void;
  onCopy: (text: string) => void;
}

export const ModelSheetModal: React.FC<ModelSheetModalProps> = ({
  item,
  orderedItems,
  kindMap,
  onClose,
  onStep,
  onCopy,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
    const t = setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => clearTimeout(t);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onStep]);

  const pageUrl = item ? `${window.location.origin}/${item.id}/` : '';
  const shareUrl = item
    ? `https://x.com/intent/post?text=${encodeURIComponent(
        item.id === 'gemini-desktop'
          ? `${item.n}, free AI picks by @${HANDLE}`
          : `${item.n}, free uncensored AI picks by @${HANDLE}`
      )}&url=${encodeURIComponent(pageUrl)}`
    : '';

  const currentIdx = item ? Math.max(0, orderedItems.findIndex((o) => o.id === item.id)) : 0;

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            key="scrim"
            className="scrim on"
            id="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            className="sheet on"
            id="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shTitle"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
          >
            <div className={`sh-head k-${item.k}`} id="shHead">
              <span id="shKind">
                {`${item.free ? 'FREE · ' : ''}${kindMap[item.k]?.[1] ?? item.k}${
                  item.new ? ' · NEW' : ''
                }${item.old ? ' · older pick' : ''}${item.adult ? ' · 18+' : ''}`}
              </span>
              <button
                ref={closeBtnRef}
                className="icon-btn"
                id="shClose"
                type="button"
                aria-label="Close"
                onClick={onClose}
              >
                &times;
              </button>
            </div>

            <motion.div
              ref={bodyRef}
              key={item.id}
              className="sh-body"
              id="shBody"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 id="shTitle">{item.n}</h2>
              <p className="d">{item.d}</p>

              <div className="acts">
                <a
                  className="btn accent"
                  href={item.u}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.ul} {'\u2197'}
                </a>
                <button
                  className="btn sm"
                  type="button"
                  onClick={() => onCopy(pageUrl)}
                >
                  Copy link
                </button>
                <a
                  className="btn sm"
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Share on X
                </a>
              </div>

              <div className="facts">
                {item.f.map(([k, v], idx) => {
                  const isNoLoginFact =
                    /no sign-up|no login|no account|no key/i.test(v) ||
                    (/^(sign-?up|account|login)$/i.test(k) && /^no\b/i.test(v.trim()));
                  const isLocalFact = /\b100%\s*local\b|\blocal\b/i.test(v);
                  return (
                    <div
                      className={`fact${
                        isNoLoginFact ? ' is-nologin' : isLocalFact ? ' is-local' : ''
                      }`}
                      key={idx}
                    >
                      <span>{k}</span>
                      <b>{v}</b>
                    </div>
                  );
                })}
              </div>

              <div className="blk">
                <h3>What it is</h3>
                <p>{item.w}</p>
              </div>

              {item.hosts && (
                <>
                  <div className="blk">
                    <h3>Where to run it</h3>
                    <div className="hosts">
                      {item.hosts.map((x, idx) => (
                        <div className="host" key={idx}>
                          <div className="hh">
                            <span>{x.h}</span>
                            <span>
                              {x.i} / {x.o}
                            </span>
                          </div>
                          <div className="hp">
                            {x.a} · per 1M in / out · {x.c} context
                          </div>
                          <div className="hp">
                            <code>{x.id}</code>
                          </div>
                          <a href={x.src} target="_blank" rel="noopener noreferrer">
                            Host page {'\u2197'}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                  {item.cheapest && (
                    <div className="blk">
                      <h3>Cheapest way</h3>
                      <p>{item.cheapest}</p>
                    </div>
                  )}
                </>
              )}

              {item.steps && (
                <div className="blk">
                  <h3>{item.steps[0]}</h3>
                  <ol>
                    {item.steps[1].map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}

              {item.code && (
                <div className="blk">
                  <p className="code-t">{item.code[0]}</p>
                  <div className="code">
                    <button
                      className="copy"
                      type="button"
                      onClick={() => onCopy(item.code![2])}
                    >
                      Copy
                    </button>
                    <pre>
                      <code>{item.code[2]}</code>
                    </pre>
                  </div>
                  {item.note && <p>{item.note}</p>}
                </div>
              )}

              {item.links && (
                <div className="blk links">
                  {item.links.map(([label, url], idx) => (
                    <a key={idx} href={url} target="_blank" rel="noopener noreferrer">
                      {label} {'\u2197'}
                    </a>
                  ))}
                </div>
              )}

              <div className="fol">
                <div className="me">
                  <img src={AVATAR_URL} alt="" width={46} height={46} loading="lazy" />
                  <div>
                    <b>Curated by @{HANDLE}</b>
                    <small>New free uncensored picks land on X first.</small>
                  </div>
                </div>
                <a
                  className="btn sm"
                  href={FOLLOW_URL}
                  data-follow
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow @{HANDLE} on X
                </a>
              </div>

              <div className="sh-nav">
                <button
                  className="btn sm"
                  type="button"
                  id="shPrev"
                  onClick={() => onStep(-1)}
                >
                  &larr; Prev
                </button>
                <span>
                  {currentIdx + 1} / {orderedItems.length}
                </span>
                <button
                  className="btn sm"
                  type="button"
                  id="shNext"
                  onClick={() => onStep(1)}
                >
                  Next &rarr;
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
