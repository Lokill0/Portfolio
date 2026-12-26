import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
} from "react-icons/fa";
import { projects, type Project } from "../data/portfolio";
import GitHubActivity from "./GitHubActivity";

const Projects = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const scrollCarousel = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".project-card");
    const amount = card ? card.offsetWidth + 18 : track.clientWidth * 0.8;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    track.scrollBy({
      left: direction * amount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const updateCarouselState = () => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".project-card");
    if (!card) return;

    const step = card.offsetWidth + 18;
    const maxIndex = Math.max(
      0,
      Math.round((track.scrollWidth - track.clientWidth) / step)
    );
    const index = Math.round(track.scrollLeft / step);

    setPageCount(maxIndex + 1);
    setActiveIndex(Math.min(Math.max(index, 0), maxIndex));
  };

  useLayoutEffect(() => {
    updateCarouselState();
    window.addEventListener("resize", updateCarouselState);

    return () => {
      window.removeEventListener("resize", updateCarouselState);
    };
  }, []);

  const openProject = (project: Project) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
    setShowDetails(false);
  };

  const closeProject = () => setSelectedProject(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeProject();
      if (event.key !== "Tab" || !modalRef.current) return;

      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <section id="progetti" className="projects-section">
      <div className="container">
        <div className="projects-heading">
          <div>
            <p className="section-eyebrow">Portfolio</p>
            <h2>Progetti</h2>
          </div>
          <p className="projects-intro">
            Una selezione di progetti sviluppati con React.
          </p>
        </div>

        <div className="projects-carousel-wrap">
          <button
            type="button"
            className="projects-arrow projects-arrow-left"
            onClick={() => scrollCarousel(-1)}
            aria-label="Progetto precedente"
          >
            <FaArrowLeft aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            className="projects-track"
            onScroll={updateCarouselState}
            aria-label="Carosello dei progetti"
          >
            {projects.map((project) => (
              <article key={project.id} className="project-card">
                <button
                  type="button"
                  className="project-card-main"
                  onClick={() => openProject(project)}
                  aria-label={`Apri i dettagli di ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-card-image"
                    loading="lazy"
                  />
                  <span className="project-card-content">
                    <span className="project-card-title">{project.title}</span>
                    <span className="project-card-description">
                      {project.shortDescription}
                    </span>
                    <span className="project-tech-list">
                      {project.technologies.slice(0, 3).map((technology) => (
                        <span key={technology} className="project-tech">
                          {technology}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>

                <div className="project-card-links">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt aria-hidden="true" /> Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="projects-arrow projects-arrow-right"
            onClick={() => scrollCarousel(1)}
            aria-label="Progetto successivo"
          >
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>

        <div className="projects-dots" aria-label="Posizione nel carosello">
          {Array.from({ length: pageCount }).map((_, index) => (
            <span
              key={index}
              className={
                index === activeIndex ? "projects-dot active" : "projects-dot"
              }
              aria-hidden="true"
            />
          ))}
        </div>

        <GitHubActivity />
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onMouseDown={closeProject}
        >
          <div
            ref={modalRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="project-modal-close"
              onClick={closeProject}
              aria-label="Chiudi i dettagli del progetto"
            >
              <FaTimes aria-hidden="true" />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.imageAlt}
              className="project-modal-image"
            />

            <div className="project-modal-content">
              <p className="section-eyebrow">{selectedProject.category}</p>
              <h3 id="project-modal-title">{selectedProject.title}</h3>
              <p>{selectedProject.shortDescription}</p>

              {showDetails && (
                <div className="project-modal-details">
                  <h4>Panoramica</h4>
                  <p>{selectedProject.longDescription}</p>

                  <h4>Funzionalità</h4>
                  <ul>
                    {selectedProject.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <h4>Tecnologie</h4>
                  <div className="project-tech-list">
                    {selectedProject.technologies.map((technology) => (
                      <span key={technology} className="project-tech">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-modal-actions">
                <button
                  type="button"
                  className="project-action project-action-primary"
                  onClick={() => setShowDetails((value) => !value)}
                  aria-expanded={showDetails}
                >
                  {showDetails ? "Mostra meno" : "Leggi di più"}
                </button>

                <a
                  className="project-action"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub aria-hidden="true" /> Apri repository
                </a>

                {selectedProject.liveUrl && (
                  <a
                    className="project-action"
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaExternalLinkAlt aria-hidden="true" /> Apri live
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;