import React, { useState } from 'react';
import { websiteAppStoreUrl } from '../utils/visitSource';

const HOME = '../index.html';
const LINKS: { label: string; href: string; key: string }[] = [
  { label: 'Golfers', href: `${HOME}#/golfers`, key: 'golfers' },
  { label: 'Coaches', href: `${HOME}#/coaches`, key: 'coaches' },
  { label: 'About', href: `${HOME}#/about`, key: 'about' },
  { label: 'Personality test', href: '../golfti/index.html', key: 'golfti' },
  { label: 'Leaderboard', href: '../leaderboard/index.html', key: 'leaderboard' },
  { label: 'Contact', href: `${HOME}#/contact`, key: 'contact' },
];

const CSS = `
.nx-top{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px clamp(16px,4vw,40px);background:linear-gradient(rgba(3,7,10,.88),rgba(3,7,10,.55));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(251,248,236,.08);font-family:Manrope,system-ui,sans-serif}
.nx-logo{display:flex;align-items:center;gap:10px;color:#fbf8ec;text-decoration:none;font-family:'Big Shoulders Display',sans-serif;font-weight:800;font-size:18px;letter-spacing:.12em}
.nx-logo img{width:34px;height:34px;border-radius:9px;box-shadow:0 0 18px rgba(246,199,68,.35)}
.nx-links{display:flex;gap:4px;flex-wrap:wrap}
.nx-links a{color:rgba(251,248,236,.72);text-decoration:none;font-size:14px;font-weight:600;padding:8px 12px;border-radius:999px;transition:color .2s,background .2s}
.nx-links a:hover{color:#fbf8ec;background:rgba(251,248,236,.08)}
.nx-links a.on{color:#03070a;background:#f6c744}
.nx-r{display:flex;align-items:center;gap:8px}
.nx-dl{display:inline-flex;align-items:center;min-height:40px;padding:0 18px;border-radius:999px;background:#f6c744;color:#03070a;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 0 24px rgba(246,199,68,.35)}
.nx-mb{display:none;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid rgba(251,248,236,.25);background:transparent;color:#fbf8ec;font-weight:700;font-size:14px;cursor:pointer}
.nx-menu{display:none}
.nx-foot{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:12px 24px;justify-content:space-between;align-items:center;padding:28px clamp(16px,4vw,40px);border-top:1px solid rgba(251,248,236,.08);color:rgba(251,248,236,.5);font:13px Manrope,system-ui,sans-serif}
.nx-foot a{color:rgba(251,248,236,.6);text-decoration:none;margin-left:16px}
.nx-foot a:hover{color:#fbf8ec}
@media(max-width:980px){.nx-links{display:none}.nx-mb{display:inline-flex;align-items:center}
.nx-menu.open{display:flex;flex-direction:column;position:fixed;top:68px;left:12px;right:12px;z-index:49;padding:10px;border-radius:18px;background:rgba(6,12,16,.97);border:1px solid rgba(251,248,236,.12)}
.nx-menu a{color:#fbf8ec;text-decoration:none;font:600 16px Manrope,system-ui,sans-serif;padding:14px 16px;border-radius:12px}
.nx-menu a.on{color:#f6c744}}
@media(max-width:440px){.nx-logo span{display:none}}
`;

export const NextChrome: React.FC<{ current: 'golfti' | 'leaderboard'; children: React.ReactNode }> = ({ current, children }) => {
  const [open, setOpen] = useState(false);
  const dl = websiteAppStoreUrl();
  return (
    <>
      <style>{CSS}</style>
      <header className="nx-top">
        <a className="nx-logo" href={HOME} aria-label="Sneaky Academy home">
          <img src="../../assets/sneakyswing.png" alt="" width={34} height={34} />
          <span>SNEAKY ACADEMY</span>
        </a>
        <nav className="nx-links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.key} href={l.href} className={l.key === current ? 'on' : undefined}>{l.label}</a>
          ))}
        </nav>
        <div className="nx-r">
          <a className="nx-dl" href={dl} target="_blank" rel="noopener">Download</a>
          <button className="nx-mb" type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </header>
      <nav className={`nx-menu${open ? ' open' : ''}`} aria-label="Menu">
        {LINKS.map((l) => (
          <a key={l.key} href={l.href} className={l.key === current ? 'on' : undefined} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      {children}
      <footer className="nx-foot">
        <span>© 2026 Perflection.AI, Inc.</span>
        <span>
          <a href="https://perflection.ai/legal/privacy" target="_blank" rel="noopener">Privacy</a>
          <a href="https://perflection.ai/legal/terms" target="_blank" rel="noopener">Terms</a>
        </span>
      </footer>
    </>
  );
};
