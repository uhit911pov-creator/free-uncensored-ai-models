import React from 'react';
import { motion } from 'framer-motion';
import { FOLLOW_URL, HANDLE, PROFILE_URL } from '../data/models';
import { XSocialIcon } from './Icons';

interface HeroSectionProps {
  totalItems: number;
  freeActiveCount: number;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ totalItems, freeActiveCount }) => {
  const scrollToKind = (kindId: string) => {
    const el = document.getElementById('browse');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    const btn = document.querySelector<HTMLButtonElement>(`button[data-k="${kindId}"]`);
    if (btn) btn.click();
  };

  return (
    <section className="hero">
      <div className="wrap">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <span className="sticker">
            <i></i>
            {freeActiveCount} free picks · 16 Dec 2026
          </span>
          <h1>
            Free <span className="mark">Uncensored</span> AI Index
          </h1>
          <p className="lede">
            No-signup web chats, zero-cost API tiers, local weights matched to your GPU VRAM,
            and uncensored image generators. Direct links and copy-paste setup, curated by{' '}
            <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
              @{HANDLE}
            </a>
            .
          </p>

          <div className="hero-stats">
            <div className="stat-box">
              <b>{totalItems}</b>
              <span>Verified picks</span>
            </div>
            <div className="stat-box">
              <b>{freeActiveCount}</b>
              <span>Free tier / local</span>
            </div>
            <div className="stat-box">
              <b>0</b>
              <span>Gatekeepers</span>
            </div>
          </div>

          <div className="cta">
            <a className="btn accent" href="#browse">
              Explore catalog &darr;
            </a>
            <a
              className="btn ghost"
              href={FOLLOW_URL}
              data-follow
              target="_blank"
              rel="noopener noreferrer"
            >
              <XSocialIcon /> Follow @{HANDLE}
            </a>
          </div>
        </motion.div>

        <div className="deck">
          <motion.button
            type="button"
            className="deck-item d1"
            onClick={() => scrollToKind('web')}
            initial={{ opacity: 0, x: 64 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -10 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.06 }}
          >
            <span className="deck-num">01</span>
            <div className="deck-text">
              <strong>Instant Web Chats</strong>
              <span>Open a browser tab and prompt — zero sign-up</span>
            </div>
            <span className="deck-go" aria-hidden="true">&rarr;</span>
          </motion.button>

          <motion.button
            type="button"
            className="deck-item d2"
            onClick={() => scrollToKind('api')}
            initial={{ opacity: 0, x: 64 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -10 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.14 }}
          >
            <span className="deck-num">02</span>
            <div className="deck-text">
              <strong>$0 API Endpoints</strong>
              <span>OpenAI-compatible free tiers &amp; no-key routes</span>
            </div>
            <span className="deck-go" aria-hidden="true">&rarr;</span>
          </motion.button>

          <motion.button
            type="button"
            className="deck-item d3"
            onClick={() => scrollToKind('local')}
            initial={{ opacity: 0, x: 64 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -10 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.22 }}
          >
            <span className="deck-num">03</span>
            <div className="deck-text">
              <strong>Local GPU Weights</strong>
              <span>Filtered from 4 GB laptop VRAM to server rigs</span>
            </div>
            <span className="deck-go" aria-hidden="true">&rarr;</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
