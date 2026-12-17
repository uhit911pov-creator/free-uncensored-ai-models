import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FOLLOW_URL, HANDLE } from '../data/models';
import { FilterlessLogoIcon, XSocialIcon } from './Icons';

interface HeaderProps {
  onResetHome?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Header: React.FC<HeaderProps> = ({ onResetHome }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="top">
      <div className="wrap">
        <a
          className="logo"
          href="/"
          aria-label="reijjb Free Uncensored AI Index home"
          onClick={onResetHome}
        >
          <FilterlessLogoIcon />
          <span>
            reijjb<small>uncensored ai index</small>
          </span>
        </a>
        <nav className="nav" aria-label="Sections">
          <a href="/#browse">Browse</a>
          <a href="/#playgrounds">Test Labs</a>
          <a href="/#words">Words</a>
        </nav>
        <a
          className="btn accent sm follow-top"
          href={FOLLOW_URL}
          data-follow
          target="_blank"
          rel="noopener noreferrer"
        >
          <XSocialIcon />
          <span className="t-long">Follow&nbsp;</span>@{HANDLE}
        </a>
      </div>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
    </header>
  );
};
