import React from 'react';
import { motion } from 'framer-motion';
import { KindTuple, ModelItem, ModelKind } from '../data/models';

interface CategoryDoorsProps {
  kinds: KindTuple[];
  items: ModelItem[];
  onSelectKind: (kind: ModelKind) => void;
}

export const CategoryDoors: React.FC<CategoryDoorsProps> = ({ kinds, items, onSelectKind }) => {
  const activeCount = (kind: ModelKind) =>
    items.filter((m) => m.k === kind && !m.old).length;

  return (
    <section className="lanes-sec">
      <div className="wrap">
        <span className="eyebrow">Select category</span>
        <div className="doors" id="doors">
          {kinds.map(([key, label, sub], idx) => (
            <motion.button
              key={key}
              className={`door k-${key}`}
              type="button"
              data-kind={key}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                onSelectKind(key);
                const el = document.getElementById('browse');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="door-wm" aria-hidden="true">
                {String(activeCount(key)).padStart(2, '0')}
              </span>
              <div className="door-top">
                <b>{label}</b>
                {key !== 'hosted' && <i className="fr">FREE</i>}
              </div>
              <small>{sub}</small>
              <div className="door-foot">
                <span>{activeCount(key)} active</span>
                <span className="door-arrow" aria-hidden="true">&rarr;</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
