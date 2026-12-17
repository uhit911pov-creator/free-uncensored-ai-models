import React from 'react';
import { motion } from 'framer-motion';
import { GLOSSARY_WORDS } from '../data/models';

const WORD_ACCENTS = [
  '#ef4444',
  '#fb923c',
  '#f43f5e',
  '#c084fc',
  '#38bdf8',
  '#34d399',
];

export const GlossarySection: React.FC = () => {
  return (
    <section className="sec words-sec" id="words">
      <div className="wrap">
        <div className="words-head">
          <span className="eyebrow">Quick words</span>
          <h2>What the tags mean</h2>
        </div>
        <div className="words">
          {GLOSSARY_WORDS.map((item, idx) => {
            const accent = WORD_ACCENTS[idx % WORD_ACCENTS.length];
            return (
              <motion.div
                className="word"
                key={item.term}
                style={{ '--word-c': accent } as React.CSSProperties}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <span className="word-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="word-top">
                  <b>{item.term}</b>
                  <span className="word-dot" aria-hidden="true" />
                </div>
                <p>{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
