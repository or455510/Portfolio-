import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useLayoutEffect, useRef } from "react";
import { FaArrowRight, FaGithub } from "react-icons/fa6";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { projectCategories, webprojects } from "../constants/myprojects";
import ProjectModal from "./ProjectModal";
import { gsap, ScrollTrigger } from "../lib/gsap";

export default function Projects() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? webprojects
        : webprojects.filter((project) =>
            project.categories.includes(activeCategory)
          ),
    [activeCategory]
  );

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".projects-title-reveal",
        { autoAlpha: 0, y: 64 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.13,
          ease: "power4.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".project-card",
        { autoAlpha: 0, y: 76, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="section-shell">
      <div className="site-container py-24 sm:py-28">
        <div className="section-heading-grid">
          <div className="projects-title-reveal">
            <p className="section-kicker">Selected work</p>
            <h2 className="section-title">Projects that show how I think and build.</h2>
          </div>
          <p className="section-lead projects-title-reveal">
            A mix of full-stack systems and focused frontend builds. Start with
            the featured commerce projects, then filter by the work most
            relevant to you.
          </p>
        </div>

        <div className="projects-title-reveal mt-10 flex flex-wrap gap-2" aria-label="Filter projects">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`filter-button ${
                activeCategory === category ? "filter-button-active" : ""
              }`}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={false}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className={`project-card ${project.featured ? "md:col-span-2 xl:col-span-1" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="project-image-wrap"
                  aria-label={`View details for ${project.name}`}
                >
                  <img
                    src={project.images[0]}
                    alt={project.imageAlt || `${project.name} interface`}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="project-image-overlay">
                    <span>View case study</span>
                    <FaArrowRight />
                  </div>
                  {project.featured && <span className="featured-label">Featured</span>}
                </button>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((technology) => (
                      <span key={technology} className="tech-badge">{technology}</span>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
                    {project.summary}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-link"
                    >
                      Details <FaArrowRight />
                    </button>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="icon-button"
                        aria-label={`Open ${project.name} on GitHub`}
                      >
                        <FaGithub />
                      </a>
                    ) : (
                      <span className="private-label">Private / local build</span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="empty-state">
            <HiOutlineSquares2X2 />
            No projects in this category yet.
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
