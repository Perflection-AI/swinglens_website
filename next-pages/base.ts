// Runs before any component module: pages under public/next/<page>/ load
// shared assets from public/ two folders up, and send "contact" to the
// Next site's contact sheet.
(window as unknown as { __SITE_BASE__: string }).__SITE_BASE__ = '../../';
(window as unknown as { __NEXT_CONTACT__: string }).__NEXT_CONTACT__ = '../index.html#/contact';
export {};
