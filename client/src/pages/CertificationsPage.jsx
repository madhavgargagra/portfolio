import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { certificationsData, achievementsData } from '../data/credentialsData.js';

const filters = ['All', 'Certifications', 'Campus life'];

const campusNotes = {
  'ach-drama-club-chair': 'I led rehearsals and helped the club put on student productions.',
  'ach-football-runnerup': 'My team finished second in the inter-department football tournament.',
  'ach-nukkad-natak': 'Our street play placed second at Sabrang.',
  'ach-hackjklu': 'I took part in JKLU’s annual hackathon with a student team.',
  'ach-fest-coordinator': 'I volunteered with decor, stage setup, and backstage coordination.',
  'ach-intercollege-drama': 'I represented JKLU with the university’s drama team.',
  'ach-muqabala-spardha': 'I took part in cultural, literary, and sports events for my student house.',
};

export default function CertificationsPage() {
  const [filter, setFilter] = useState(filters[0]);

  return (
    <div className="folio">
      <Navbar />
      <main className="folio-shell folio-page">
        <header className="folio-page__mast">
          <h1 className="folio-display">Certifications &amp; campus life</h1>
          <p className="folio-lead">Alongside my degree, I’ve taken courses in Linux, machine learning, and databases. I’ve also spent time on the football pitch and with the university’s Drama Club.</p>
        </header>
        <div className="folio-switcher" role="group" aria-label="Filter certifications and campus activities">
          {filters.map((value) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>
          ))}
        </div>
        {filter !== 'Campus life' && (
          <section className="folio-record-group" aria-labelledby="credentials-title">
            <h2 className="folio-subtitle" id="credentials-title">Courses I’ve taken</h2>
            <div className="folio-credential-list">
              {certificationsData.map((item) => (
                <article className="folio-home-experience__entry folio-credential" key={item.id}>
                  <div>
                    <h3>{item.title}</h3>
                    <small>{item.issuer} · {item.issueDate}</small>
                  </div>
                  <div>
                    <small>{item.typeBadge}{item.creditHours && (' · ' + item.creditHours)}</small>
                    {item.skills.length > 0 && <p>{item.skills.join(', ')}</p>}
                    {item.badgeUrl && <a className="folio-text-link" href={item.badgeUrl} target="_blank" rel="noopener noreferrer">{item.verificationLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>}
                    {item.certificateFile && <a className="folio-text-link" href={item.certificateFile} target="_blank" rel="noopener noreferrer">View certificate <ArrowUpRight size={16} aria-hidden="true" /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        {filter !== 'Certifications' && (
          <section className="folio-record-group" aria-labelledby="campus-life-title">
            <h2 className="folio-subtitle" id="campus-life-title">Around campus</h2>
            <div className="folio-credential-list">
              {achievementsData.map((item) => (
                <article className="folio-home-experience__entry folio-credential" key={item.id}>
                  <div>
                    <h3>{item.title}</h3>
                    <small>{item.organization} · {item.date}</small>
                  </div>
                  <div>
                    <p>{campusNotes[item.id]}</p>
                    {item.verificationUrl && <a className="folio-text-link" href={item.verificationUrl} target="_blank" rel="noopener noreferrer">View record <ArrowUpRight size={16} aria-hidden="true" /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
