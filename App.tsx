import React, { useState, useEffect } from 'react';
import { PromoBanner } from './components/PromoBanner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AppSection } from './components/AppSection';
import { CommunitySection } from './components/CommunitySection';
import { Testimonials } from './components/Testimonials';
import { Collaborations } from './components/Collaborations';
import { GolfTIPage } from './components/GolfTIPage';
import { About } from './components/About';
import { CoachesPage } from './components/CoachesPage';
import { StudentsPage } from './components/StudentsPage';
import { ContactPage } from './components/ContactPage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { Footer } from './components/Footer';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsAndConditions } from './components/TermsAndConditions';
import { InviteLanding } from './components/InviteLanding';
import { FeedbackLanding } from './components/FeedbackLanding';
import { StudentInviteLanding } from './components/StudentInviteLanding';
import { CoachLoginLanding } from './components/CoachLoginLanding';
import { CommunityLinkLanding, CommunityLinkKind } from './components/CommunityLinkLanding';
import { ConsentBanner } from './components/ConsentBanner';
import { getPath } from './utils/paths';
import { linkPageType } from './utils/linkPages';
import { startConsentedAnalytics } from './utils/consent';

// Served as static pages built from site/next.html (scripts/postbuild.mjs PAGES with a sheet).
const MARKETING_PATHS = ['/', '/students', '/coaches', '/about', '/golfti', '/leaderboard', '/contact'];

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    let firstLoad = true;
    const handleLocationChange = () => {
      // The marketing pages (/, /students, /coaches, ...) are built from site/next.html by
      // scripts/postbuild.mjs. When a link inside the app (legal pages, invite pages) moves to
      // one of them, load that page at the same address instead of the old React version.
      // Only after a move inside the app: on the first load the static page was not found (for
      // example /about/ with a slash), so go to the address without the slash once, or show the
      // React page, and never reload the same address in a loop.
      const path = window.location.pathname.replace(/\/+$/, '') || '/';
      if (import.meta.env.PROD && MARKETING_PATHS.includes(path)) {
        if (!firstLoad) {
          window.location.replace(window.location.href);
          return;
        }
        if (path !== window.location.pathname) {
          window.location.replace(path + window.location.search + window.location.hash);
          return;
        }
      }
      firstLoad = false;
      setCurrentPath(window.location.pathname);
    };

    // Listen for popstate events (back/forward button)
    window.addEventListener('popstate', handleLocationChange);
    
    // Check pathname on mount
    handleLocationChange();

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // PostHog and Clarity: an earlier visit's choice, or PostHog by default outside Europe (utils/consent.ts).
  useEffect(() => {
    startConsentedAnalytics();
  }, []);

  const appPrivacyPaths = ['/privacy', getPath('privacy')];
  const appTermsPaths = ['/terms', getPath('terms')];
  const websitePrivacyPaths = ['/legal/privacy', getPath('legal/privacy')];
  const websiteTermsPaths = ['/legal/terms', getPath('legal/terms')];
  const golftiPaths = ['/golfti', getPath('golfti')];
  const aboutPaths = ['/about', getPath('about')];
  const coachesPaths = ['/coaches', getPath('coaches')];
  const studentsPaths = ['/students', getPath('students')];
  const contactPaths = ['/contact', getPath('contact')];
  const leaderboardPaths = ['/leaderboard', getPath('leaderboard')];

  const isGolftiPage = golftiPaths.includes(currentPath);
  const isAboutPage = aboutPaths.includes(currentPath);
  const isCoachesPage = coachesPaths.includes(currentPath);
  const isStudentsPage = studentsPaths.includes(currentPath);
  const isContactPage = contactPaths.includes(currentPath);
  const isLeaderboardPage = leaderboardPaths.includes(currentPath);
  // Invite Universal Link landing — identical for everyone, no per-code logic.
  const isInvitePage = currentPath === '/invite' || currentPath.startsWith('/invite/');
  // Feedback share landing (0905) — /f/{token}, same Universal-Link pattern as /invite.
  const isFeedbackSharePage = currentPath === '/f' || currentPath.startsWith('/f/');

  const isPrivacyPage = appPrivacyPaths.includes(currentPath);
  const isTermsPage = appTermsPaths.includes(currentPath);
  const isWebsitePrivacyPage = websitePrivacyPaths.includes(currentPath);
  const isWebsiteTermsPage = websiteTermsPaths.includes(currentPath);

  // Community links from the app: /friend/{code}, /coach/{id}, /group/{code} (not /coaches, the marketing page).
  const communityLink = currentPath.match(/^\/(friend|coach|group)(\/|$)/)?.[1] as CommunityLinkKind | undefined;

  let pageContent: React.ReactNode;

  if (currentPath === '/student-invite' || currentPath.startsWith('/student-invite/')) {
    pageContent = <StudentInviteLanding />;
  } else if (currentPath === '/login' || currentPath.startsWith('/login/')) {
    pageContent = <CoachLoginLanding />;
  } else if (communityLink) {
    pageContent = <CommunityLinkLanding kind={communityLink} />;
  } else if (isGolftiPage) {
    pageContent = <GolfTIPage />;
  } else if (isAboutPage) {
    pageContent = <About />;
  } else if (isCoachesPage) {
    pageContent = <CoachesPage />;
  } else if (isStudentsPage) {
    pageContent = <StudentsPage />;
  } else if (isContactPage) {
    pageContent = <ContactPage />;
  } else if (isLeaderboardPage) {
    pageContent = <LeaderboardPage />;
  } else if (isInvitePage) {
    pageContent = <InviteLanding />;
  } else if (isFeedbackSharePage) {
    pageContent = <FeedbackLanding />;
  } else if (isPrivacyPage) {
    pageContent = <PrivacyPolicy />;
  } else if (isTermsPage) {
    pageContent = <TermsAndConditions />;
  } else if (isWebsitePrivacyPage) {
    pageContent = (
      <div className="min-h-screen bg-paper">
        <Header />
        <main className="pt-24">
          <PrivacyPolicy variant="website" />
        </main>
        <Footer />
      </div>
    );
  } else if (isWebsiteTermsPage) {
    pageContent = (
      <div className="min-h-screen bg-paper">
        <Header />
        <main className="pt-24">
          <TermsAndConditions variant="website" />
        </main>
        <Footer />
      </div>
    );
  } else {
    pageContent = (
      <div className="min-h-screen bg-paper">
        <Header />
        <main>
          <Hero />
          <AppSection />
          <CommunitySection />
          <Testimonials />
          <Collaborations />
        </main>
        <Footer />
      </div>
    );
  }

  // The promo banner advertises one coach's code and App Store campaign: on a link page it would
  // pull a student away from the coach whose link they opened (utils/linkPages.ts).
  const isLinkPage = linkPageType(currentPath) !== null;

  return (
    <>
      {!isLinkPage && <PromoBanner />}
      {pageContent}
      <ConsentBanner />
    </>
  );
};

export default App;
