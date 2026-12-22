import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { API_ENDPOINTS } from '../config/api.js';
import { personalData } from '../data/personalData.js';
import { educationTimeline, internshipsTimeline } from '../data/timelineData.js';

export default function AboutPage() {
  return (
    <div className="folio">
      <Navbar />
      <main className="folio-shell folio-page">
        <header className="folio-page__mast folio-hero__layout folio-personal-intro">
          <div>
            <h1 className="folio-display">A little about me</h1>
            <div className="folio-lead folio-personal-intro__copy">
              <p>I’m Madhav. I study computer science at JK Lakshmipat University in Jaipur. I enjoy learning how websites work, how computers learn from data, and what satellite images can tell us about the places we live.</p>
              <p>Theatre and football are both part of my life on campus. I’ve chaired the Drama Club, helped backstage at Sabrang, and played in the university’s inter-department football tournament.</p>
            </div>
            <div className="folio-actions">
              <a className="folio-text-link" href={API_ENDPOINTS.resumePdf} target="_blank" rel="noopener noreferrer">Résumé (PDF) <ArrowDownToLine size={16} aria-hidden="true" /></a>
              <a className="folio-text-link" href={API_ENDPOINTS.resumeDocx} download="Madhav-Garg-Resume.docx">Résumé (DOCX) <ArrowDownToLine size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="folio-portrait">
            <img src={import.meta.env.BASE_URL + 'profile-photo.jpg'} alt="Portrait of Madhav Garg" width="720" height="720" />
            <figcaption><span>{personalData.location}</span><span>Class of {personalData.expectedGraduation}</span></figcaption>
          </figure>
        </header>

        <div className="folio-home-about folio-personal-history">
          <section aria-labelledby="education-title">
            <h2 className="folio-subtitle" id="education-title">Education</h2>
            {educationTimeline.map(({ id, institution, period, degree }) => (
              <article className="folio-home-experience__entry" key={id}>
                <h3>{degree}</h3>
                <small>{institution}</small>
                <small>{period}</small>
              </article>
            ))}
          </section>
          <section aria-labelledby="internships-title">
            <h2 className="folio-subtitle" id="internships-title">Internships</h2>
            {internshipsTimeline.map(({ id, organization, role, period }) => (
              <article className="folio-home-experience__entry" key={id}>
                <h3>{organization}</h3>
                <small>{role}</small>
                <small>{period}</small>
              </article>
            ))}
          </section>
        </div>

        <section className="folio-campus-note folio-personal-note" aria-labelledby="outside-class-title">
          <h2 className="folio-subtitle" id="outside-class-title">Outside class</h2>
          <p>As Drama Club chair, I helped lead rehearsals and stage student productions. I’ve represented JKLU at an inter-college drama competition and helped with backstage coordination at Sabrang.</p>
          <p>On the sports side, my team finished runner-up in the university’s inter-department football tournament.</p>
          <Link className="folio-text-link" to="/certifications">My certifications and campus activities <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
