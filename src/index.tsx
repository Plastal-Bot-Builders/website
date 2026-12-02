import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import './App.css';
import App from './App';
import { ThemeProvider } from './theme/ThemeProvider';
import Admin from './pages/admin';
import SiteLoader from './components/ui/SiteLoader';

const container = document.getElementById('root')!;
const root = createRoot(container);

// Optional: set if deploying under a subpath (e.g., GitHub Pages)
const basename = process.env.PUBLIC_URL || undefined;

root.render(
  <React.StrictMode>
    <HelmetProvider>
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <Suspense fallback={<SiteLoader />}>
          <Routes>
            <Route path="/admin" element={<Admin />} />
            <Route path="/*" element={<App />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
    </HelmetProvider>
  </React.StrictMode>
);