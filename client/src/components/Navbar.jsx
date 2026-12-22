import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme.js';
import Logo from './Logo.jsx';

const navigation = [
  ['Projects', '/projects'],
  ['About', '/about'],
  ['Certifications', '/certifications'],
  ['Contact', '/contact'],
];

const themeChoices = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const firstLink = useRef(null);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (!menuOpen) return;

    firstLink.current?.focus();
    function dismissOnOutsidePress(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener('pointerdown', dismissOnOutsidePress);
    return () => document.removeEventListener('pointerdown', dismissOnOutsidePress);
  }, [menuOpen]);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="folio-nav" ref={header} onKeyDown={handleKeyDown}>
      <div className="folio-shell folio-nav__inner">
        <Link to="/" className="folio-brand" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>
        <nav className="folio-nav__links" id="portfolio-nav" aria-label="Main navigation" data-open={menuOpen}>
          {navigation.map(([label, path], index) => (
            <NavLink key={path} to={path} ref={index === 0 ? firstLink : undefined} onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="folio-nav__actions">
          <div className="folio-theme" role="group" aria-label="Color theme" data-theme={theme}>
            {themeChoices.map(({ value, label, Icon }) => (
              <label className="folio-theme__option" key={value}>
                <input type="radio" name="portfolio-theme" value={value} aria-label={label} checked={theme === value} onChange={(event) => setTheme(value, event.currentTarget.getBoundingClientRect())} />
                <span className="folio-theme__label"><Icon size={15} aria-hidden="true" /><span>{label}</span></span>
              </label>
            ))}
          </div>
          <button className="folio-icon-button folio-nav__menu" type="button" ref={menuButton} onClick={() => setMenuOpen((open) => !open)} aria-controls="portfolio-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
