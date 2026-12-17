import React from 'react';
import { motion } from 'framer-motion';
import { AVATAR_URL, FOLLOW_URL, HANDLE, PROFILE_URL } from '../data/models';
import { XSocialIcon } from './Icons';

export const FooterCta: React.FC = () => {
  return (
    <>
      <div className="wrap">
        <motion.div
          className="foot-cta"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="me">
            <div className="av-ring">
              <img
                data-av
                src={AVATAR_URL}
                alt={`@${HANDLE}`}
                width={64}
                height={64}
                loading="lazy"
              />
            </div>
            <div>
              <span className="foot-kicker">X / LIVE UPDATES</span>
              <h3>Want the next drop?</h3>
              <p>New free uncensored models and AI tools land on X first.</p>
            </div>
          </div>
          <a
            className="btn accent"
            href={FOLLOW_URL}
            data-follow
            target="_blank"
            rel="noopener noreferrer"
          >
            <XSocialIcon /> Follow @{HANDLE} on X
          </a>
        </motion.div>
      </div>

      <footer className="bottom">
        <div className="wrap">
          <p>
            <b>Free Uncensored Models</b> by{' '}
            <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
              @{HANDLE}
            </a>
            . Links checked 16 Dec 2026. Prices and limits are what each host shows; they change,
            so check the host page before you pay. Read each model license and follow the law where
            you live.
          </p>
        </div>
      </footer>
    </>
  );
};
