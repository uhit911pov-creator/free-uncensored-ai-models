import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AVATAR_URL, FOLLOW_URL, HANDLE } from '../data/models';
import { XSocialIcon } from './Icons';

const TOKEN_KEY = 'reijjb-access-token';

function readToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

function saveToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // ignore storage errors
  }
}

function clearToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

interface FollowGateModalProps {
  onUnlock?: (handle: string) => void;
}

export const FollowGateModal: React.FC<FollowGateModalProps> = ({ onUnlock }) => {
  const [checked, setChecked] = useState(false);
  const [open, setOpen] = useState(false);
  const [handleInput, setHandleInput] = useState('');
  const [followedClicked, setFollowedClicked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    const token = readToken();

    if (!token) {
      setChecked(true);
      setOpen(true);
      return;
    }

    fetch(`/api/access/status?token=${encodeURIComponent(token)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.allowed) {
          setOpen(false);
        } else {
          clearToken();
          setOpen(true);
        }
      })
      .catch(() => {
        if (!active) return;
        setOpen(true);
      })
      .finally(() => {
        if (active) setChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      window.scrollTo({ top: 0 });
      root.classList.add('fl-wall');
    } else {
      root.classList.remove('fl-wall');
    }
    return () => {
      root.classList.remove('fl-wall');
    };
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleaned = handleInput.trim();
    if (!cleaned) {
      setErrorMsg('Enter your X @username first.');
      inputRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/access/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle: cleaned }),
      });
      const data = await res.json();
      if (!res.ok || !data?.allowed || !data?.token) {
        setErrorMsg(data?.detail || 'Verification failed. Check your @username.');
        return;
      }

      if (data.bonus) {
        clearToken();
      } else {
        saveToken(data.token);
      }
      setOpen(false);
      onUnlock?.(data.handle);
    } catch {
      setErrorMsg('Backend unavailable. Make sure the access server is running.');
    } finally {
      setLoading(false);
    }
  };

  if (!checked) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="gate"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gateTitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <motion.div
            className="gate-box"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div className="gate-head">
              <div className="av-ring">
                <img src={AVATAR_URL} alt={`@${HANDLE}`} width={72} height={72} />
              </div>
              <span className="gate-kicker">SUBSCRIBER ACCESS</span>
              <h2 id="gateTitle">Follow @{HANDLE} to unlock</h2>
              <p>
                Access t_<strong className="gate-egg">O</strong> the full uncensored AI catalog
                &amp; free test labs is open to subscribers. Follow on X and enter your @username
                below.
              </p>
            </div>

            <div className="gate-step">
              <span className="gate-step-num">01</span>
              <a
                className="btn accent gate-follow"
                href={FOLLOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setFollowedClicked(true)}
              >
                <XSocialIcon /> Follow @{HANDLE} on X {'\u2197'}
              </a>
            </div>

            <form className="gate-form" onSubmit={handleSubmit}>
              <div className="gate-step">
                <span className="gate-step-num">02</span>
                <label className="vh" htmlFor="gateHandle">
                  Your X @username
                </label>
                <input
                  ref={inputRef}
                  id="gateHandle"
                  className="gate-input"
                  type="text"
                  placeholder="@y𝗢ur_x_username"
                  autoComplete="off"
                  spellCheck={false}
                  value={handleInput}
                  onChange={(e) => {
                    setHandleInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                />
              </div>

              {errorMsg && (
                <div className="gate-err" role="alert">
                  {errorMsg}
                </div>
              )}

              <button
                className="btn gate-submit"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? 'Checking...'
                  : followedClicked
                    ? 'Verify & Unlock Site'
                    : 'Enter with @username'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
