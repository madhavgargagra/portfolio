import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData.js';
import { getScreenshotUrl, projectScreenshots } from '../data/projectMedia.js';
import './ProjectShowcase.css';

const stories = {
  ecosort: {
    name: 'EcoSort',
    problem: 'You’re holding a piece of packaging and trying to work out which bin to use. EcoSort lets you take a photo and look up the sorting guidance on the spot.',
    built: 'I built a scanner that works with a camera or an uploaded photo, plus a sorting game for practising without a bin in front of you.',
    works: 'I kept image processing in the browser so photos could stay on the device. MobileNet v2 runs through TensorFlow.js, and a service worker supports offline use.',
    screenshots: projectScreenshots.ecosort,
  },
  'lung-cancer-prediction': {
    name: 'Lung Cancer Prediction',
    problem: 'For this coursework, I wanted to see how different models handled the same set of inputs, including what changed when I adjusted a risk factor.',
    built: 'I put a Flask interface over the models so someone could change sample inputs and compare the outputs without opening a notebook.',
    works: 'I evaluated XGBoost, SVM, KNN, and logistic regression on structured data. The interface exposes the outputs and feature-importance visuals for exploration.',
    screenshots: projectScreenshots['lung-cancer-prediction'],
  },
  'insider-threat-detection': {
    name: 'Insider Threat Detection',
    problem: 'Security teams work through large volumes of activity logs. Repeated low-priority alerts make potentially unusual behavior harder to spot.',
    built: 'During my internship, I worked on a scoring pipeline and dashboards that gave analysts, investigators, leads, and administrators different views of the same alerts.',
    works: 'A weighted five-factor score and an Isolation Forest help rank unusual activity. A FastAPI service delivers results to a Next.js dashboard with role-based access.',
  },
  'festival-event-management': {
    name: 'Festival & Event Management',
    problem: 'Festival organizers need to keep venues, events, and administrative roles in sync as schedules and responsibilities change.',
    built: 'My coursework team built a React app where attendees could browse events and organizers could update the records they were responsible for.',
    works: 'React talks to an Express API. Sequelize maps event records to MySQL tables, where foreign keys enforce relationships between records.',
  },
};

const projects = projectsData.filter(({ slug }) => slug in stories);
const firstDemoSlug = projects.find(({ slug }) => stories[slug].screenshots)?.slug;
const chapters = [['The problem', 'problem'], ['What I built', 'built'], ['How it works', 'works']];

function DemoScreen({ screenshot, className = '', active = true, index }) {
  const url = getScreenshotUrl(screenshot.file);

  return (
    <figure className={`case-visual__screenshot ${className}`} inert={!active} style={index > 0 ? { opacity: `var(--case-screen-${index}, 0)` } : undefined}>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot of ${screenshot.caption}`}>
        <img src={url} alt={screenshot.alt} loading="lazy" decoding="async" />
      </a>
      {index === undefined && (
        <figcaption className="case-visual__caption">{screenshot.caption}{screenshot.source && <span>{screenshot.source}</span>}</figcaption>
      )}
    </figure>
  );
}

function DemoScreens({ screenshots, stage }) {
  const current = screenshots[stage];
  return (
    <div className="case-visual">
      <div className="case-visual__screen-stack">
        {screenshots.map((screenshot, index) => (
          <DemoScreen key={screenshot.file} screenshot={screenshot} active={stage === index} index={index} />
        ))}
      </div>
      <p className="case-visual__caption case-visual__stack-caption">
        {current.caption}{current.source && <span>{current.source}</span>}
      </p>
      <DemoScreen screenshot={screenshots[0]} className="case-visual__first-screen" />
    </div>
  );
}

export default function ProjectShowcase() {
  const showcase = useRef(null);
  const [active, setActive] = useState(0);
  const activeProject = Math.floor(active / chapters.length);

  useEffect(() => {
    const section = showcase.current;
    const steps = [...section.querySelectorAll('.case-chapter')];
    const mediaCases = [...section.querySelectorAll('[data-demo-screens]')].map((article) => ({
      article,
      visual: article.querySelector('.case-visual'),
      firstStep: steps.indexOf(article.querySelector('.case-chapter')),
      progress: [],
    }));
    const compactLayout = window.matchMedia('(max-width: 700px), (max-height: 620px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let current = 0;

    function measure() {
      frame = 0;
      const readingLine = Math.min(275, Math.max(155, window.innerHeight * 0.33));
      const tolerance = 10;
      const offsets = steps.map((step) => readingLine - step.getBoundingClientRect().top);

      if (compactLayout.matches && !reducedMotion.matches) {
        for (const { visual, firstStep } of mediaCases) {
          const pinnedTop = parseFloat(getComputedStyle(visual).top);
          const previewLine = pinnedTop + visual.offsetHeight + 28;
          for (let index = 0; index < chapters.length; index += 1) {
            offsets[firstStep + index] += previewLine - readingLine;
          }
        }
      }

      let next = current;
      while (next + 1 < steps.length && offsets[next + 1] >= tolerance) {
        next += 1;
      }
      while (next > 0 && offsets[next] < -tolerance) {
        next -= 1;
      }

      const fadeDistance = compactLayout.matches ? 112 : Math.min(140, window.innerHeight * 0.2);
      for (const { article, firstStep, progress } of mediaCases) {
        for (let index = 1; index < chapters.length; index += 1) {
          const fraction = Math.max(0, Math.min(1, 0.5 + offsets[firstStep + index] / fadeDistance));
          const opacity = fraction * fraction * (3 - 2 * fraction);
          if (progress[index] === opacity) continue;
          progress[index] = opacity;
          article.style.setProperty(`--case-screen-${index}`, opacity);
        }
      }

      if (next !== current) {
        current = next;
        setActive(current);
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reducedMotion.addEventListener('change', onScroll);
    onScroll();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reducedMotion.removeEventListener('change', onScroll);
    };
  }, []);

  return (
    <section id="showcase" className="case-showcase" ref={showcase} aria-labelledby="case-showcase-title">
      <div className="case-showcase__inner">
        <header className="case-showcase__header">
          <div>
            <h2 id="case-showcase-title">Selected work</h2>
          </div>
          <Link className="case-text-link" to="/projects">All projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </header>
        <nav className="case-showcase__index" aria-label="Jump to a case study">
          {projects.map(({ slug }, index) => (
            <a key={slug} href={`#case-${slug}`} aria-current={index === activeProject ? 'location' : undefined}>
              {stories[slug].name}
            </a>
          ))}
        </nav>

        {projects.map((project, projectIndex) => {
          const { slug, category, links } = project;
          const story = stories[slug];
          const stage = Math.min(2, Math.max(0, active - projectIndex * chapters.length));
          return (
            <article className="case-study" key={slug} id={`case-${slug}`} aria-labelledby={`case-title-${slug}`} data-demo-screens={story.screenshots ? '' : undefined}>
              <div className="case-study__visual">
                <p className="case-study__category">{category}</p>
                <h3 id={`case-title-${slug}`}>{story.name}</h3>
                {slug === firstDemoSlug && (
                  <p className="case-scroll-hint"><ArrowDown size={15} aria-hidden="true" /> Scroll to see the demo screens</p>
                )}
                {story.screenshots && <DemoScreens screenshots={story.screenshots} stage={stage} />}
              </div>
              <div className="case-study__reading">
                {chapters.map(([label, key], chapterIndex) => (
                  <section key={key} className="case-chapter" data-current={stage === chapterIndex ? 'true' : undefined} aria-labelledby={`case-${slug}-${key}`}>
                    <h4 id={`case-${slug}-${key}`}>{label}</h4>
                    <p>{story[key]}</p>
                    {story.screenshots && chapterIndex > 0 && (
                      <DemoScreen screenshot={story.screenshots[chapterIndex]} className="case-visual__inline-screen" />
                    )}
                    {key === 'works' && (
                      <>
                        <ul className="case-study__stack" aria-label="Technologies">
                          {project.technologies.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
                        </ul>
                        {slug === 'lung-cancer-prediction' && <p className="case-study__note">Educational demo. It has no clinical validation.</p>}
                        {slug === 'insider-threat-detection' && <p className="case-study__note">Private internship project. Evaluated with simulated workloads.</p>}
                        <div className="case-study__links">
                          <Link className="case-button" to={`/projects/${slug}`}>Full case study <ArrowRight size={15} aria-hidden="true" /></Link>
                          {links.liveDemo.isAvailable && <a className="case-text-link" href={links.liveDemo.url} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
                          {links.github.isAvailable && <a className="case-text-link" href={links.github.url} target="_blank" rel="noopener noreferrer">Code <ArrowUpRight size={15} aria-hidden="true" /></a>}
                        </div>
                      </>
                    )}
                  </section>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
