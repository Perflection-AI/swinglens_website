/**
 * Link landing pages: the pages a coach's or the app's link opens.
 *
 *   /invite/<code>                      a coach's invite code
 *   /student-invite/<id>?token=&email=  an account reservation token and the invitee's email
 *   /f/<token>                          a share token
 *   /login/<token>                      a one-use login token
 *   /friend/<code>                      a golfer's friend code (Community)
 *   /group/<code>                       a group's or a challenge's code (Community)
 *   /coach/<id>                         a coach's public page (Community; not /coaches, the marketing page)
 *
 * Their URLs carry credentials or personal data, so analytics only ever see a path template
 * (`/invite/:id`), Clarity (session recording) never loads on them, and the site-wide promo banner
 * is hidden (it advertises another coach's code).
 *
 * The inline script at the top of index.html repeats this pattern: it runs before the bundle loads.
 * Change both together.
 */
export type LinkType = 'invite' | 'f' | 'student-invite' | 'login' | 'friend' | 'coach' | 'group';

const LINK_PAGE = /^\/(invite|f|student-invite|login|friend|coach|group)(\/|$)/;

/** The link type of `pathname`, or null for every other page. */
export const linkPageType = (pathname: string = window.location.pathname): LinkType | null => {
  const match = pathname.match(LINK_PAGE);
  return match ? (match[1] as LinkType) : null;
};

/** What analytics see instead of a link page's path. */
export const linkPageTemplate = (type: LinkType): string => `/${type}/:id`;

/**
 * Any link-page URL or path inside `text`, query and hash included, becomes its template:
 * `https://perflection.ai/student-invite/12?token=…&email=…` → `https://perflection.ai/student-invite/:id`.
 * Used on every string an analytics event carries (current URL, referrer, session entry URL,
 * autocaptured hrefs), so a token can't leak through a property we did not think of.
 */
const LINK_URL_IN_TEXT = /((?:https?:\/\/[^\s/"'?#]+)?)\/(invite|f|student-invite|login|friend|coach|group)(?=[/?#"'\s]|$)[^\s"']*/g;

export const scrubLinkUrls = (text: string): string =>
  text.replace(LINK_URL_IN_TEXT, (_match, origin: string, type: string) => `${origin}/${type}/:id`);
