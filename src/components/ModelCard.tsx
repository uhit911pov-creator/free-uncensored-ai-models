import React from 'react';
import { motion } from 'framer-motion';
import { KindTuple, ModelItem, ModelKind } from '../data/models';

interface ModelCardProps {
  item: ModelItem;
  kindMap: Record<ModelKind, KindTuple>;
  onOpen: (id: string) => void;
}

const NO_LOGIN_TAGS = new Set(['no sign-up', 'no login', 'no account', 'no key']);

export const ModelCard: React.FC<ModelCardProps> = ({ item, kindMap, onOpen }) => {
  const kindLabel = kindMap[item.k]?.[1] ?? item.k;
  const isNoLogin = NO_LOGIN_TAGS.has(item.tag.toLowerCase());

  return (
    <motion.button
      className={`card k-${item.k}`}
      type="button"
      data-id={item.id}
      aria-label={`${item.n}, open details`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onOpen(item.id)}
    >
      <span className={`band k-${item.k}`}>
        <span className="band-badges">
          {item.free ? <span className="bfree">FREE</span> : <span className="bkind">{kindLabel}</span>}
          {item.new ? <span className="bnew">NEW</span> : null}
          {item.adult ? <span className="badge18">18+</span> : null}
        </span>
        <span className={`tag${isNoLogin ? ' tag-nologin' : ''}`}>{item.tag}</span>
      </span>
      <span className="body">
        <h4>{item.n}</h4>
        <p>{item.d}</p>
        <span className="foot">
          {item.k === 'hosted' ? (
            <span>
              <b>{item.prov}</b> · cheapest
            </span>
          ) : (
            <span>{item.sub}</span>
          )}
          <span className="go" aria-hidden="true">
            &rarr;
          </span>
        </span>
      </span>
    </motion.button>
  );
};
