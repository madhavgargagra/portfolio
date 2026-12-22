import { ArrowDown, ArrowDownToLine } from 'lucide-react';
import { API_ENDPOINTS } from '../config/api.js';
import { personalData } from '../data/personalData.js';

function moveProjectButton(event) {
  if (event.pointerType !== 'mouse') return;

  const button = event.currentTarget;
  const { left, top, width, height } = button.getBoundingClientRect();
  button.style.setProperty('--project-button-x', `${((event.clientX - left) / width - 0.5) * 6}px`);
  button.style.setProperty('--project-button-y', `${((event.clientY - top) / height - 0.5) * 4}px`);
}

function resetProjectButton(event) {
  event.currentTarget.style.removeProperty('--project-button-x');
  event.currentTarget.style.removeProperty('--project-button-y');
}

export default function HeroSection() {
  return (
    <section id="hero" className="folio-hero" aria-labelledby="folio-title">
      <div className="folio-shell">
        <div className="folio-hero__layout">
          <div className="folio-hero__copy">
            <h1 id="folio-title"><span>Hi, I’m</span> {personalData.name}.</h1>
            <div className="folio-hero__intro">
              <p>I study computer science at JK Lakshmipat University in Jaipur. I’m curious about how the web works and how computers learn from data.</p>
              <p>Outside class, I’m into theatre and football. I’ve chaired the Drama Club and played in our university’s inter-department tournament.</p>
            </div>
            <div className="folio-actions">
              <a className="folio-button folio-hero__project-button" href="#showcase" onPointerMove={moveProjectButton} onPointerLeave={resetProjectButton} onPointerCancel={resetProjectButton}>
                <span>See my projects <ArrowDown size={16} aria-hidden="true" /></span>
              </a>
              <a className="folio-text-link" href={API_ENDPOINTS.resumePdf} target="_blank" rel="noopener noreferrer">
                Résumé (PDF) <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="folio-portrait folio-hero__portrait">
            <img src={import.meta.env.BASE_URL + 'profile-photo.jpg'} alt="Portrait of Madhav Garg" width="720" height="720" fetchPriority="high" />
            <figcaption><span>{personalData.location}</span><span>Class of {personalData.expectedGraduation}</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
