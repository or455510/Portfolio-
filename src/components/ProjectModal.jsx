import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { FaArrowRight, FaGithub, FaXmark, FaUpRightFromSquare } from "react-icons/fa6";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const gallery = project?.images || [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          role="presentation"
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              type="button"
              onClick={onClose}
              className="modal-close"
              aria-label="Close project details"
            >
              <FaXmark />
            </button>

            <div className="modal-image">
              <img
                src={gallery[0]}
                alt={project.imageAlt || `${project.name} preview`}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="section-kicker">Project case study</p>
              <h2 id="project-modal-title" className="mt-2 text-2xl font-semibold sm:text-3xl">
                {project.name}
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.categories.map((category) => (
                  <span key={category} className="tech-badge">{category}</span>
                ))}
              </div>

              <p className="mt-5 leading-7 text-slate-400">{project.overview}</p>

              {gallery.length > 1 && (
                <div className="mt-7">
                  <h3 className="modal-subtitle">Screenshots</h3>
                  <div className="modal-gallery mt-3">
                    {gallery.map((image, index) => (
                      <img
                        key={image}
                        src={image}
                        alt={project.galleryAlts?.[index] || `${project.name} screenshot ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-7 grid gap-7 sm:grid-cols-2">
                <div>
                  <h3 className="modal-subtitle">Main features</h3>
                  <ul className="feature-list">
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </div>
                <div className="space-y-6">
                  {project.responsibilities?.length > 0 && (
                    <div>
                      <h3 className="modal-subtitle">My responsibilities</h3>
                      <ul className="feature-list">
                        {project.responsibilities.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  )}
                  <div>
                    <h3 className="modal-subtitle">Challenge</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{project.challenge}</p>
                  </div>
                  <div>
                    <h3 className="modal-subtitle">Result</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{project.result}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <span key={technology} className="tech-badge">{technology}</span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="button button-primary">
                    <FaGithub /> View code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="button button-primary">
                    <FaUpRightFromSquare /> Live demo
                  </a>
                )}
                <a href="#contact" onClick={onClose} className="button button-secondary">
                  Build something similar <FaArrowRight />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}