import React, { useEffect, useRef, useState } from 'react';
import {
  analyticsDisabledHere,
  bannerMode,
  BannerMode,
  ConsentChoice,
  onOpenCookieSettings,
  readConsent,
  saveConsent,
} from '../utils/consent';
import { getPath } from '../utils/paths';

/**
 * The analytics choice (utils/consent.ts). Shows on a first visit, and again from the footer's
 * "Cookie settings". Two versions, same layout: the two buttons are the same size, side by side,
 * one tap each.
 *  - "choice" (Europe, UTC/unknown time zone, Global Privacy Control): Decline / Accept; nothing
 *    optional runs until Accept.
 *  - "notice" (everywhere else): Opt out / OK; Google Analytics, PostHog and Meta Pixel already run, OK also
 *    allows Clarity's session recordings, Opt out turns everything off.
 * Legal pages never open it on their own: they load no analytics.
 *
 * While it is open the page gets the banner's height as bottom padding, so nothing at the bottom
 * of a page (the /f/ page's "Open in SneakySwing") is stuck under it. It sits below WeChat's
 * "open in Safari" cover (WeChatOpenInBrowser, z-[2000]) and above the promo strip (z-[1500]).
 */
export const ConsentBanner: React.FC = () => {
  const [mode] = useState<BannerMode>(() => bannerMode());
  const [current, setCurrent] = useState<ConsentChoice | null>(() => readConsent());
  const [open, setOpen] = useState(() => readConsent() === null && !analyticsDisabledHere());
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!open || !box) return;
    const pad = () => {
      document.body.style.paddingBottom = `${box.offsetHeight + 24}px`;
    };
    pad();
    const observer = new ResizeObserver(pad);
    observer.observe(box);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = '';
    };
  }, [open]);

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        setCurrent(readConsent());
        setOpen(true);
      }),
    [],
  );

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    setOpen(false);
    setCurrent(choice);
    saveConsent(choice);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
      ref={boxRef}
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-[400px] z-[1900]"
    >
      <div className="bg-white rounded-2xl border border-ink/10 shadow-soft-xl p-4 sm:p-5 text-left">
        <p id="cookie-banner-title" className="font-display font-bold text-ink text-[14px] sm:text-[15px] mb-1">
          {mode === 'notice' ? 'Analytics on perflection.ai' : 'Cookies on perflection.ai'}
        </p>
        <p id="cookie-banner-text" className="text-subtle text-[12px] sm:text-[13px] leading-snug sm:leading-relaxed">
          {mode === 'notice' ? (
            <>
              We use Google Analytics, PostHog and Meta Pixel to learn how people find and use this
              site and how our ads perform; Meta can also use your visit for ads. OK also allows
              Microsoft Clarity session recordings; Opt out turns all of them off. Change it later in{' '}
            </>
          ) : (
            <>
              With your OK, Google Analytics, Microsoft Clarity (session recordings), PostHog and Meta
              Pixel measure how visitors use this site and how our ads perform, and Meta can use your
              visit for ads. Decline and they set no cookies; Google gets only cookieless counts.
              Change it later in{' '}
            </>
          )}
          <span className="text-ink font-semibold">Cookie settings</span>, in the site footer.{' '}
          <a href={getPath('legal/privacy')} className="text-green font-semibold underline underline-offset-2">
            Privacy Policy
          </a>
        </p>
        {current && (
          <p className="mt-2 text-[12px] text-subtle">
            Your current choice:{' '}
            <span className="font-semibold text-ink">
              {current === 'granted' ? (mode === 'notice' ? 'OK' : 'Accepted') : mode === 'notice' ? 'Opted out' : 'Declined'}
            </span>
          </p>
        )}
        <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="py-2.5 px-4 rounded-full bg-white text-green border border-green text-sm font-semibold transition-colors duration-200 hover:bg-green-light/60"
          >
            {mode === 'notice' ? 'Opt out' : 'Decline'}
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="py-2.5 px-4 rounded-full bg-green text-white border border-green text-sm font-semibold transition-all duration-200 hover:brightness-110"
          >
            {mode === 'notice' ? 'OK' : 'Accept'}
          </button>
        </div>
      </div>
    </div>
  );
};
