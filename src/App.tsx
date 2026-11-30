/// <reference types="react-scripts" />
import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import './App.css';

import Home from './pages/home';

import { Grid } from 'react-loader-spinner';
import { Scrollbars } from 'rc-scrollbars';
import Chatbot from './components/Chatbot/Chatbot';
import ErrorBoundary from './components/ErrorBoundary';
import RoboCoreLoader from './components/RoboCore/RoboCoreLoader'; // not lazy: it shows while RoboCore's code loads
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { DefaultSEO } from './components/SEO';
import WorkbenchGrid from './components/ui/WorkbenchGrid';
import { useSiteMotion } from './lib/useSiteMotion';

// Route-level code splitting: each page loads only when visited.
const About = lazy(() => import('./pages/about'));
const StoryPage = lazy(() => import('./pages/story'));
const Support = lazy(() => import('./pages/support'));
const Programs = lazy(() => import('./pages/programs'));
const SpikePrimeBootcamp = lazy(() => import('./pages/programmes/SpikePrimeBootcamp'));
const IntroRoboticsWorkshop = lazy(() => import('./pages/programmes/IntroRoboticsWorkshop'));
const RoboticsAiBootcamp = lazy(() => import('./pages/programmes/RoboticsAiBootcamp'));
const MembershipForm = lazy(() => import('./pages/membershipform'));
const ProjectsPage = lazy(() => import('./pages/projects'));
const NewsPage = lazy(() => import('./pages/news'));
const IctazTechFair2026 = lazy(() => import('./pages/news-ictaz-2026'));
const JourneyToGeneva = lazy(() => import('./pages/journey-to-geneva'));
const Research = lazy(() => import('./pages/research'));
const Privacy = lazy(() => import('./pages/privacy'));
const Terms = lazy(() => import('./pages/terms'));
const Error404 = lazy(() => import('./pages/error'));

// RoboCore: a stand-alone section with its own header and footer (RoboCoreLayout). The Plastal-Bot site links in;
// RoboCore pages don't link back. New RoboCore pages go in as child routes of /robocore below.
const RoboCoreLayout = lazy(() => import('./components/RoboCore/RoboCoreLayout'));
const RoboCorePage = lazy(() => import('./pages/robocore'));
const RoboCoreDownload = lazy(() => import('./pages/robocore-download'));
const RoboCoreIde = lazy(() => import('./pages/robocore-ide'));
const RoboCoreHardware = lazy(() => import('./pages/robocore-hardware'));
const RoboCoreVision = lazy(() => import('./pages/robocore-vision'));
const RoboCorePilot = lazy(() => import('./pages/robocore-pilot'));

// Project subpages
const GypulShowcase = lazy(() => import('./components/Projects/GypulShowcase'));


// Team/Partner pages
const Technicbots = lazy(() => import('./components/Technibots/technicbots'));
const DavidProfile = lazy(() => import('./components/Technibots/David'));

const RouteLoader: React.FC = () => {
  const location = useLocation();
  // RoboCore has its own loader (its app icon, the gear ring spinning) in place of the site's grid.
  if (location.pathname.startsWith('/robocore')) return <RoboCoreLoader />;
  return (
    <div
      className="loader-background visible"
      role="status"
      aria-live="polite"
      aria-label="Page loading"
    >
      <div className="loader-container">
        <Grid
          visible={true}
          height="80"
          width="80"
          color={'var(--loader-spinner, #0CFFBB)'}
          ariaLabel="page-loading"
          radius="12.5"
        />
        <span className="sr-only">Loading page content...</span>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const location = useLocation();
  const scrollbarsRef = useRef<Scrollbars>(null);
  const mainRef = useRef<HTMLElement>(null);

  // Scroll motion (text decrypts, headings type, grids stagger in) on every page except RoboCore's, which has its
  // own look. See src/lib/useSiteMotion.ts.
  useSiteMotion(mainRef, !location.pathname.startsWith('/robocore'), location.pathname);

  // Scroll back to the top whenever the route changes (the app scrolls
  // inside the rc-scrollbars view, not the window).
  useEffect(() => {
    if (!location.hash) {
      scrollbarsRef.current?.scrollToTop();
    }
  }, [location.pathname, location.hash]);

  return (
    <HelmetProvider>
      <DefaultSEO />
      <Helmet>
        <html lang="en" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Scrollbars
        ref={scrollbarsRef}
        style={{ width: '100%', minHeight: '100vh' }}
        autoHide={false}
        renderView={({ style, ...props }) => (
          <div {...props} style={style} className="app-scroll-view" />
        )}
        renderThumbVertical={({ style, ...props }) =>
          <div
            {...props}
            style={{ ...style, backgroundColor: 'var(--scrollbar-thumb)', borderRadius: '4px' }}
            className="custom-scrollbar-thumb"
          />
        }
        renderThumbHorizontal={({ style, ...props }) =>
          <div
            {...props}
            style={{ ...style, backgroundColor: 'var(--scrollbar-thumb)', borderRadius: '4px' }}
            className="custom-scrollbar-thumb"
          />
        }
      >
        <div style={{ position: 'relative', minHeight: '100vh' }} className="overflow-x-clip">
          {/* The site's workbench: measured grid, rulers and crosshair. Not under RoboCore pages: they cover the whole
              window with their own colours, and while one loads the grid would show through. */}
          {!location.pathname.startsWith('/robocore') && (
            <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>
              <WorkbenchGrid />
            </div>
          )}

          {/* Render your routes */}
          <main ref={mainRef} id="main-content" className="relative" style={{ zIndex: 1 }}>
            <Suspense fallback={<RouteLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/about" element={<About />} />
                <Route path="/membershipform" element={
                  <ErrorBoundary>
                    <MembershipForm />
                  </ErrorBoundary>
                } />
                {/* The Blog list, the Events list and the Environmental Rover page were removed (28 Nov 2026). Their old
                    addresses forward to the nearest page that still exists; single stories keep their own addresses. */}
                <Route path="/blogs" element={<Navigate to="/news" replace />} />
                <Route path="/blogs/:slug" element={<StoryPage kind="blog" />} />
                <Route path="/events/:slug" element={<StoryPage kind="event" />} />
                <Route path="/support" element={<Support />} />
                <Route path="/programs" element={<Programs />} />
                {/* One page per programme (list: src/data/programmes.ts). Completed ones are records of what
                    happened; the planned one says plainly that it has not run yet. */}
                <Route path="/programs/spike-prime-bootcamp" element={<SpikePrimeBootcamp />} />
                <Route path="/programs/intro-robotics-workshop" element={<IntroRoboticsWorkshop />} />
                <Route path="/programs/robotics-ai-bootcamp" element={<RoboticsAiBootcamp />} />
                <Route path="/events" element={<Navigate to="/programs" replace />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/ictaz-tech-fair-2026" element={<IctazTechFair2026 />} />
                <Route path="/journey-to-geneva" element={<JourneyToGeneva />} />
                <Route path="/research" element={<Research />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />

                {/* The nine old Support sub-pages were replaced by the one Support page (30 Nov 2026). Their addresses
                    forward to it, to the matching section where there is one. */}
                <Route path="/support/sponsorships" element={<Navigate to="/support#partner" replace />} />
                <Route path="/support/corporate-partnerships" element={<Navigate to="/support#partner" replace />} />
                <Route path="/support/educational-institutions" element={<Navigate to="/support#partner" replace />} />
                <Route path="/support/nonprofits" element={<Navigate to="/support#partner" replace />} />
                <Route path="/support/mentorship" element={<Navigate to="/support#volunteer" replace />} />
                <Route path="/support/technical-support" element={<Navigate to="/support#volunteer" replace />} />
                <Route path="/support/event-coordination" element={<Navigate to="/support#volunteer" replace />} />
                <Route path="/support/donations" element={<Navigate to="/support" replace />} />
                <Route path="/support/fundraising" element={<Navigate to="/support" replace />} />

                {/* RoboCore: /robocore and its own subpages (/robocore/...) */}
                <Route path="/robocore" element={
                  <ErrorBoundary>
                    <RoboCoreLayout />
                  </ErrorBoundary>
                }>
                  <Route index element={<RoboCorePage />} />
                  <Route path="ide" element={<RoboCoreIde />} />
                  <Route path="hardware" element={<RoboCoreHardware />} />
                  <Route path="vision" element={<RoboCoreVision />} />
                  <Route path="download" element={<RoboCoreDownload />} />
                  <Route path="pilot" element={<RoboCorePilot />} />
                </Route>

                {/* Project Pages */}
                <Route path="/projects/gypul" element={
                  <ErrorBoundary>
                    <GypulShowcase />
                  </ErrorBoundary>
                  } />
                <Route path="/projects/enviro-monitor" element={<Navigate to="/projects" replace />} />

                {/* Team/Partner Pages */}
                <Route path="/team/technicbots" element={
                  <ErrorBoundary>
                    <Technicbots />
                  </ErrorBoundary>
                } />
                <Route path="/team/david" element={
                  <ErrorBoundary>
                    <DavidProfile />
                  </ErrorBoundary>
                } />

                {/* Catch-all route for 404 */}
                <Route path="*" element={<Error404 />} />
              </Routes>
            </Suspense>
          </main>
        </div>
        {/* The Plastal-Bot assistant belongs to the Plastal-Bot site, not to the stand-alone RoboCore pages. */}
        {!location.pathname.startsWith('/robocore') && <Chatbot />}
      </Scrollbars>
    </HelmetProvider>
  );
};

export default App;
