import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { API_ENDPOINTS } from '../config/api.js';

export default function FoundationPage() {
  const [health, setHealth] = useState('Checking…');

  useEffect(() => {
    const controller = new AbortController();
    async function checkHealth() {
      try {
        const response = await fetch(API_ENDPOINTS.health, { signal: controller.signal });
        setHealth(response.ok ? 'Online' : 'Unavailable');
      } catch {
        if (!controller.signal.aborted) setHealth('Unavailable');
      }
    }
    checkHealth();
    return () => controller.abort();
  }, []);

  return (
    <div className="folio">
      <Navbar />
      <main className="folio-shell folio-page">
        <header className="folio-page__mast">
          <h1 className="folio-display">Site information</h1>
          <p className="folio-lead">This portfolio uses React and Vite on the client and Express with MongoDB for contact submissions.</p>
        </header>
        <dl className="folio-detail-summary"><dt>Contact API</dt><dd role="status">{health}</dd></dl>
      </main>
      <Footer />
    </div>
  );
}
