import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { projectsData, plannedProjectsData } from '../data/projectsData.js';
import { projectScreenshots, getScreenshotUrl } from '../data/projectMedia.js';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectSlug = slug === 'event-management-system' ? 'festival-event-management' : slug;
  const project = [...projectsData, ...plannedProjectsData].find((item) => item.slug === projectSlug);
  const cover = projectScreenshots[projectSlug]?.[0];

  return (
    <div className="folio">
      <Navbar />
      <main className="folio-shell folio-page">
        <header className="folio-page__mast">
          <Link to="/projects" className="folio-text-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
          <h1 className="folio-display">{project?.title || 'Project not found'}</h1>
          {project && (
            <>
              <p className="folio-lead">{project.subtitle}</p>
              <div className="folio-actions">
                {project.links?.liveDemo?.isAvailable && (
                  <a className="folio-button" href={project.links.liveDemo.url} target="_blank" rel="noopener noreferrer">Open live demo <ArrowUpRight size={16} aria-hidden="true" /></a>
                )}
                {project.links?.github?.isAvailable && (
                  <a className="folio-text-link" href={project.links.github.url} target="_blank" rel="noopener noreferrer">View source code <ArrowUpRight size={16} aria-hidden="true" /></a>
                )}
              </div>
            </>
          )}
        </header>
        {project && (
          <>
            {project.caseStudyHighlights && (
              <dl className="folio-project-highlights">
                {project.caseStudyHighlights.map(({ label, text }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {cover && (
              <figure className="folio-detail-image">
                <img src={getScreenshotUrl(cover.file)} alt={cover.alt} width="1274" height="717" />
                <figcaption>{cover.caption}{cover.source && (' · ' + cover.source)}</figcaption>
              </figure>
            )}
            <div className="folio-body-grid">
              <aside>
                <dl className="folio-detail-summary">
                  <dt>Category</dt><dd>{project.category}</dd>
                  {project.role && <><dt>My role</dt><dd>{project.role}</dd></>}
                  <dt>Status</dt><dd>{project.status || project.badge}</dd>
                  {project.metrics?.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
                <ul className="folio-tags" aria-label="Technologies">
                  {(project.technologies || project.plannedTechnologies || []).map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </aside>
              <div>
                {(project.disclaimer || project.note) && <p className="folio-notice">{project.disclaimer || project.note}</p>}
                {project.problemStatement && (
                  <section className="folio-record-group">
                    <h2 className="folio-subtitle">The problem</h2>
                    <p className="folio-prose">{project.problemStatement}</p>
                  </section>
                )}
                <section className="folio-record-group">
                  <h2 className="folio-subtitle">{project.plannedScope ? 'Project concept' : 'What I built'}</h2>
                  <p className="folio-prose">{project.description || project.summary}</p>
                </section>
                {project.verifiedFeatures?.length > 0 && (
                  <section className="folio-record-group">
                    <h2 className="folio-subtitle">How it works</h2>
                    {project.verifiedFeatures.map(({ name, description, verification }) => (
                      <div className="folio-record" key={name}>
                        <h3>{name}</h3>
                        <p>{description}</p>
                        {verification && <p className="folio-notice">{verification}</p>}
                      </div>
                    ))}
                  </section>
                )}
                {project.plannedScope && (
                  <section className="folio-record-group folio-prose">
                    <h2 className="folio-subtitle">Planned scope</h2>
                    <ul>{project.plannedScope.map((item) => <li key={item}>{item}</li>)}</ul>
                  </section>
                )}
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
