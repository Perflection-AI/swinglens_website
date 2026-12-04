/**
 * Links survive the App Store install (SneakySwing 261203, contract F).
 *
 * A fresh App Store install starts without the link that brought the golfer here, so tapping Download also puts the
 * page's link on the clipboard. The app's first screen has a Paste button (Apple's paste control, no "Allow Paste"
 * pop-up) that hands the link to the same place a tapped link goes, so the friend, coach or invite is waiting after
 * sign-up.
 *
 * Best effort and silent: Safari only allows the copy inside the tap, and some in-app browsers refuse it. The page's
 * own text still tells the golfer to open the link again.
 */

/** Old-style copy through a hidden text field, for browsers without the Clipboard API. Must run inside the tap. */
const legacyCopy = (text: string): boolean => {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
};

/** Copies `url` from inside a tap. True when the copy was started (the Clipboard API answers later). */
export const copyLinkForApp = (url: string): boolean => {
  try {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => undefined);
      return true;
    }
  } catch {
    // fall through to the old way
  }
  return legacyCopy(url);
};

/**
 * The page's link as the app reads it: perflection.ai pages always as https://perflection.ai (the host the app's
 * link handling knows), any other host (local dev) as it is. `search` keeps a test link's ?env= with it.
 */
export const appLinkFor = (path: string, search = ''): string => {
  const host = window.location.hostname;
  const origin = host === 'perflection.ai' || host.endsWith('.perflection.ai')
    ? 'https://perflection.ai'
    : window.location.origin;
  return `${origin}${path}${search}`;
};
