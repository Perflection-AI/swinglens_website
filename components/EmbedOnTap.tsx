import React, { useState } from 'react';

/**
 * A post from another site (Instagram, TikTok, LinkedIn) that loads only when the visitor taps it.
 *
 * Those embeds set their own cookies the moment they load (Instagram `mid`, LinkedIn `bcookie`,
 * TikTok's bot-check cookies), before anyone has answered the cookie banner. So the page shows this
 * card first and asks the other site for nothing until the tap; the tap is the visitor asking for
 * that content. The plain link opens the same post on the other site instead.
 *
 * The card is short until the tap, then takes `loadedStyle` (the post's own height).
 */
type Props = {
  /** The other site, as visitors know it: "Instagram". */
  provider: string;
  /** What the card says above the button. */
  title: string;
  /** The same post on the other site. */
  href: string;
  /** The card around the post, before and after the tap. */
  className?: string;
  /** The card's style once the post shows (for example its height). */
  loadedStyle?: React.CSSProperties;
  /** The embed itself, rendered after the tap. */
  children: React.ReactNode;
};

export const EmbedOnTap: React.FC<Props> = ({ provider, title, href, className = '', loadedStyle, children }) => {
  const [shown, setShown] = useState(false);
  if (shown) {
    return (
      <div className={className} style={loadedStyle}>
        {children}
      </div>
    );
  }
  return (
    <div className={className}>
      <div className="w-full flex flex-col items-center justify-center text-center gap-4 px-6 py-10">
        <p className="font-display font-bold text-ink text-lg">{title}</p>
        <button
          type="button"
          onClick={() => setShown(true)}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-green rounded-lg shadow-card hover:brightness-110 transition-all duration-200"
        >
          Show the {provider} post
        </button>
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-green hover:underline">
          Open on {provider} ↗
        </a>
        <p className="text-[11px] text-subtle max-w-[30ch] leading-relaxed">
          Showing it here loads it from {provider}, which may set its own cookies.
        </p>
      </div>
    </div>
  );
};
