import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import HeroSection from '../components/HeroSection.jsx';
import ProjectShowcase from '../components/ProjectShowcase.jsx';
import CampusPhotos from '../components/CampusPhotos.jsx';
import Footer from '../components/Footer.jsx';
import { internshipsTimeline } from '../data/timelineData.js';
import { personalData } from '../data/personalData.js';

export default function HomePage() {
  return (
    <div className="folio">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectShowcase />
        <div className="folio-shell folio-section folio-home-personal">
          <section className="folio-campus-note folio-home-about" aria-labelledby="home-campus">
            <div>
              <h2 id="home-campus" className="folio-display">Outside class</h2>
              <h3>Drama Club</h3>
              <p>As Drama Club chair, I worked with more than 25 students across scriptwriting, rehearsals, and stage production. I also helped coordinate our performances at JKLU and at inter-college events.</p>
              <p>At Sabrang, I helped with stage setup and backstage schedules. Our street play placed second there.</p>
              <h3>Football</h3>
              <p>I also played in the inter-department football tournament. My team finished second.</p>
              <Link className="folio-text-link" to="/about">More about me <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <CampusPhotos />
          </section>
          <section className="folio-home-experience" aria-labelledby="home-internships">
            <h2 id="home-internships" className="folio-subtitle">Internships</h2>
            <div className="folio-home-about">
              {internshipsTimeline.map(({ id, organization, role }) => (
                <article className="folio-home-experience__entry" key={id}>
                  <h3>{organization}</h3>
                  <small>{role}</small>
                </article>
              ))}
            </div>
            <Link className="folio-text-link" to="/certifications">Certifications and achievements <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </section>
        </div>
        <section className="folio-shell folio-section folio-home-contact" aria-labelledby="home-contact">
          <div>
            <h2 id="home-contact" className="folio-display">Contact</h2>
            <p>Questions about a project or want to work together? Send me a note.</p>
          </div>
          <div className="folio-actions">
            <a className="folio-text-link" href={personalData.links.email}>Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
            <Link className="folio-text-link" to="/contact">Contact form <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
