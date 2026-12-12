import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import Icon from './Icon';
import headerPortrait from '../assets/images/abbey-header-portrait.webp';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Education', path: '/education' },
  { name: 'Skills', path: '/skills' },
  { name: 'Work', path: '/projects' },
  { name: 'Writing', path: '/blogs' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const menuToggle = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => window.localStorage.getItem('site-theme') === 'dark');

  useEffect(() => setIsMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.dataset.theme = isDark ? 'dark' : 'light';
    window.localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
  }, [isDark]);
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      menuToggle.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const isActive = (path) => path === '/' ? isHome : pathname.startsWith(path);
  const menuClass = isMenuOpen ? ' main-header--menu-open' : '';
  const closeMenu = () => setIsMenuOpen(false);
  const themeSwitch = (
    <button className="theme-toggle" type="button" aria-label="Toggle theme" aria-pressed={isDark} onClick={() => setIsDark((value) => !value)}>
      <svg className="theme-toggle__svg" width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
        <path className="theme-toggle__path" d="M19 3v7M19 35v-7M32.856 11l-6.062 3.5M5.144 27l6.062-3.5M5.144 11l6.062 3.5M32.856 27l-6.062-3.5" />
        <circle className="theme-toggle__circle" cx="19" cy="19" r="12" />
        <circle className="theme-toggle__mask" cx="25" cy="14" r="9" />
      </svg>
    </button>
  );
  const menuButton = (
    <button
      ref={menuToggle}
      className="menu-toggle"
      type="button"
      aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isMenuOpen}
      aria-controls="site-menu"
      onClick={() => setIsMenuOpen((open) => !open)}
    >
      <Icon name={isMenuOpen ? 'close' : 'menu'} size={22} />
    </button>
  );

  return (
    <>
      {isHome ? (
        <header className={'main-header main-header--editorial' + menuClass}>
          <div className="editorial-header__inner">
            <Link to="/#home" className="editorial-header__name" onClick={closeMenu}>
              <img className="editorial-header__portrait" src={headerPortrait} alt="" width="300" height="300" />
              Ssenkubuge Abbey
            </Link>
            {themeSwitch}
            {menuButton}
          </div>
        </header>
      ) : (
        <>
          <header className={'main-header' + menuClass}>
            <Link to="/" className="site-mark" aria-label="Home">
              <img className="site-mark__portrait" src={headerPortrait} alt="" width="300" height="300" />
            </Link>
            <nav className="desktop-nav" aria-label="Primary navigation">
              {navLinks.map(({ name, path }) => (
                <Link key={path} to={path} className="desktop-nav__link" aria-current={isActive(path) ? 'page' : undefined}>{name}</Link>
              ))}
            </nav>
            <div className="header-socials">
              <a href="https://github.com/Abbey055?tab=overview&from=2026-08-01&to=2026-08-31" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Icon name="github" size={18} />
              </a>
              <Link to="/#contact" aria-label="Contact Abbey"><Icon name="arrow-right" size={18} /></Link>
            </div>
            {menuButton}
          </header>
          {themeSwitch}
        </>
      )}

      <nav
        id="site-menu"
        className={'mobile-menu' + (isHome ? ' mobile-menu--editorial' : '') + (isMenuOpen ? ' mobile-menu--open' : '')}
        aria-label="Site menu"
        aria-hidden={!isMenuOpen}
        inert={isMenuOpen ? undefined : ''}
      >
        <div className="mobile-menu__inner">
          {navLinks.map(({ name, path }, index) => (
            <Link
              key={path}
              to={path === '/' ? '/#home' : path}
              className="mobile-menu__link"
              aria-current={isActive(path) ? 'page' : undefined}
              style={{ '--menu-delay': (index * 32) + 'ms' }}
              onClick={closeMenu}
            >
              {name}
            </Link>
          ))}
          <div className="mobile-menu__socials">
            <a href="https://github.com/Abbey055" target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={20} /></a>
            <a href="https://youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={20} /></a>
            <a href="https://vercel.com/" target="_blank" rel="noreferrer" aria-label="Vercel"><Icon name="vercel" size={20} /></a>
            <a href="https://supabase.com/" target="_blank" rel="noreferrer" aria-label="Supabase"><Icon name="supabase" size={20} /></a>
            <a href="https://www.mysql.com/" target="_blank" rel="noreferrer" aria-label="MySQL"><Icon name="mysql" size={20} /></a>
          </div>
        </div>
      </nav>
    </>
  );
}
