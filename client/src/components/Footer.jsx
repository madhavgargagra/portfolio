import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalData } from '../data/personalData.js';
import Logo from './Logo.jsx';

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="folio-footer">
      <div className="folio-shell">
        <div className="folio-footer__main">
          <Link to="/" className="folio-brand"><Logo /></Link>
          <div className="folio-footer__links">
            <a href={personalData.links.email}>Email <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href={personalData.links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href={personalData.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="folio-footer__bottom">
          <small>© {year} Madhav Garg</small>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })}>Back to top <ArrowUp size={15} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}
