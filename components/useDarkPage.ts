import { useEffect } from 'react';
import './darkTheme.css';

// Fonts of the "Perflection Next" look. Loaded only by the pages that use the
// dark theme (Golf Personality Test, Leaderboard); other pages keep DM Sans.
const FONT_LINK_ID = 'sa-dark-fonts';
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=Manrope:wght@400;600;700&display=swap';

export const DARK_BG = '#03070a';

/**
 * Loads the dark theme fonts and paints the page body dark while the page is
 * mounted, so overscroll and short pages never flash the light site color.
 * Restores the previous body styles when the page unmounts.
 */
export function useDarkPage() {
  useEffect(() => {
    if (!document.getElementById(FONT_LINK_ID)) {
      const link = document.createElement('link');
      link.id = FONT_LINK_ID;
      link.rel = 'stylesheet';
      link.href = FONT_HREF;
      document.head.appendChild(link);
    }

    const body = document.body;
    const prevBg = body.style.backgroundColor;
    const prevColor = body.style.color;
    body.style.backgroundColor = DARK_BG;
    body.style.color = '#fbf8ec';
    body.classList.add('sa-dark-body');

    return () => {
      body.style.backgroundColor = prevBg;
      body.style.color = prevColor;
      body.classList.remove('sa-dark-body');
    };
  }, []);
}
