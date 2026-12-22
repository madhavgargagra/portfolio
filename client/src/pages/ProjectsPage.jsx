import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { projectScreenshots, getScreenshotUrl } from '../data/projectMedia.js';
import { projectsData, plannedProjectsData } from '../data/projectsData.js';

const categories = ['All projects', ...new Set(projectsData.map(({ category }) => category))];

export default function ProjectsPage() {
  const [category, setCategory] = useState(categories[0]);

  return (
    <div className="folio">
      <Navbar />
      <main className="folio-shell folio-page">
        <header className="folio-page__mast">
          <h1 className="folio-display">Projects</h1>
          <p className="folio-lead">Full-stack applications and applied machine learning, from browser-based recycling tools to security analytics.</p>
        </header>
        <div className="folio-switcher" role="group" aria-label="Filter projects by category">
          {categories.map((name) => (
            <button key={name} type="button" onClick={() => setCategory(name)} aria-pressed={category === name}>{name}</button>
          ))}
        </div>
        <div className="folio-projects-grid">
          {projectsData.filter((p) => category === categories[0] || p.category === category).map((project) => {
            const path = '/projects/' + project.slug;
            const cover = projectScreenshots[project.slug]?.[0];
            return (
              <article key={project.slug} className="folio-project">
                {cover && (
                  <Link to={path} className="folio-project__image" aria-label={'Read the case study for ' + project.title} tabIndex={-1}>
                    <img src={getScreenshotUrl(cover.file)} alt={cover.alt} width="1274" height="717" loading="lazy" />
                  </Link>
                )}
                <div className="folio-meta"><span>{project.category}</span>{!cover && <span>{project.badge}</span>}</div>
                <h2><Link to={path}>{project.title}</Link></h2>
                <p>{project.subtitle}</p>
                <ul className="folio-tags" aria-label="Technologies">
                  {project.technologies.slice(0, 5).map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
                <div className="folio-actions">
                  <Link className="folio-text-link" to={path}>Case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  {project.links.liveDemo.isAvailable && (
                    <a className="folio-text-link" href={project.links.liveDemo.url} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>
                  )}
                  {project.links.github.isAvailable && (
                    <a className="folio-text-link" href={project.links.github.url} target="_blank" rel="noopener noreferrer">Code <ArrowUpRight size={16} aria-hidden="true" /></a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {category === categories[0] && plannedProjectsData.length > 0 && (
          <section className="folio-planned" aria-labelledby="planned-title">
            <h2 id="planned-title" className="folio-subtitle">In planning</h2>
            <div className="folio-projects-grid">
              {plannedProjectsData.map((project) => (
                <article className="folio-project" key={project.slug}>
                  <div className="folio-meta">{project.category}</div>
                  <h3><Link to={'/projects/' + project.slug}>{project.title}</Link></h3>
                  <p>{project.summary}</p>
                  <Link className="folio-text-link" to={'/projects/' + project.slug}>Project plan <ArrowUpRight size={16} aria-hidden="true" /></Link>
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
