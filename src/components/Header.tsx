import React, { useEffect, useState } from 'react';
import Button from './Button';
import { useLocation, Link } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { asset } from '../utils/asset';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { resolvedTheme, toggle, setTheme } = useTheme();

  const navLinks = [
    { path: '/', label: '.home( )' },
    { path: '/about', label: '.about( )' },
    // RoboCore is reached from its preview section on the home page (src/components/RoboCorePreview.tsx).
    { path: '/news', label: '.news( )' },
    { path: '/support', label: '.support( )' },
    { path: '/programs', label: '.program( )' },
  ];

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const NavLink = ({ path, label }: { path: string; label: string }) => {
    const active = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
    return (
      <Link
        to={path}
        className={`nav-link whitespace-nowrap ${active ? 'nav-link--active' : ''}`}
        aria-current={active ? 'page' : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        {label}
      </Link>
    );
  };

  const logoSrc =
    resolvedTheme === 'dark'
    ? asset('resources/Logo/fred.svg')
    : asset('resources/Logo/fred1.svg')

  return (
    <nav className="w-full z-50 site-header max-sm:pt-2 pt-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
      {/* The visible bar is constrained to the content width so it lines up
          with the page container rather than running edge to edge. */}
      <div className="site-header__bar max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center gap-4 max-sm:py-1.5 py-2">
          {/* Logo (served from public/resources/...) */}
          <Link to="/" className="flex-shrink-0" aria-label="Plastal-Bot Builders — Home">
            {/* The logo's drawing fills 90% of the file's width but only half its height (8000x4500 canvas), so a
                square box showed it tiny. The box keeps the old heights (the bar's height stays the same) but is wider;
                object-cover trims the empty top and bottom, and the negative margin lines the drawing up with the
                bar's padding. */}
            <img
              src={logoSrc}
              alt="Plastal-Bot Builders Logo"
              width={180}
              height={96}
              className="h-12 w-[112px] -ml-[5px] sm:h-20 sm:w-[150px] sm:-ml-[7px] lg:h-24 lg:w-[180px] lg:-ml-[9px] object-cover"
            />
          </Link>

          {/* Menu button: below 1280 px the full menu (7 items) no longer fits on one line */}
          <button
            className="xl:hidden inline-flex h-11 w-11 flex-col items-center justify-center rounded-md"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className={`w-6 h-0.5 bg-text mb-1 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <div className={`w-6 h-0.5 bg-text mb-1 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-text transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-3 2xl:gap-4">
            {navLinks.map((link) => (
              <NavLink key={link.path} {...link} />
            ))}

            {/* Theme Toggle (desktop) */}
            <button
              type="button"
              onClick={toggle}
              className="theme-toggle ml-2"
              title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label="Toggle theme"
            >
              {resolvedTheme === 'dark' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>

          {/* Desktop Register Button */}
          <div className="hidden xl:block flex-shrink-0">
            <Button label="Become a Member" href="/membershipform" />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          id="mobile-menu"
          className={`xl:hidden mobile-menu ${isMenuOpen ? 'mobile-menu--open' : ''}`}
        >
          <div className="py-2 space-y-1">
            {navLinks.map((link) => (
              <div key={link.path} className="block py-2">
                <NavLink {...link} />
              </div>
            ))}

            {/* Theme (menu): a two-way switch showing both choices, with the current one lit. The menu stays open
                so the change is seen. Drawn icons, not emoji: emoji look different on every phone. */}
            <div className="theme-switch" role="group" aria-label="Theme">
              <span className="theme-switch__label">Theme</span>
              <div className="theme-switch__track">
                <button
                  type="button"
                  className={`theme-switch__option ${resolvedTheme === 'light' ? 'is-on' : ''}`}
                  aria-pressed={resolvedTheme === 'light'}
                  onClick={() => setTheme('light')}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                  Light
                </button>
                <button
                  type="button"
                  className={`theme-switch__option ${resolvedTheme === 'dark' ? 'is-on' : ''}`}
                  aria-pressed={resolvedTheme === 'dark'}
                  onClick={() => setTheme('dark')}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                  </svg>
                  Dark
                </button>
              </div>
            </div>

            <div className="pt-3 pb-2">
              <Button label="Become a Member" href="/membershipform" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
