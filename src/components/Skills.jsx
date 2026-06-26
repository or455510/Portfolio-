import { useLayoutEffect, useRef } from "react";
import {
  SiBootstrap,
  SiCss3,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPostman,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { skillGroups } from "../constants/myprojects";
import { gsap, ScrollTrigger } from "../lib/gsap";

const techIcons = [
  { label: "Laravel", icon: SiLaravel },
  { label: "React", icon: SiReact },
  { label: "JavaScript", icon: SiJavascript },
  { label: "PHP", icon: SiPhp },
  { label: "MySQL", icon: SiMysql },
  { label: "HTML5", icon: SiHtml5 },
  { label: "CSS3", icon: SiCss3 },
  { label: "Tailwind", icon: SiTailwindcss },
  { label: "Bootstrap", icon: SiBootstrap },
  { label: "Git", icon: SiGit },
  { label: "Postman", icon: SiPostman },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".skills-title-reveal",
        { autoAlpha: 0, y: 60 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.14,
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
        ".skill-group",
        { autoAlpha: 0, y: 68, rotateX: 7 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".skills-grid",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".tech-icon",
        { autoAlpha: 0, y: 28, scale: 0.9 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.055,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".tech-strip",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="section-shell border-y border-white/[0.06]">
      <div className="site-container py-24 sm:py-28">
        <div className="section-heading-grid">
          <div className="skills-title-reveal">
            <p className="section-kicker">Technical toolkit</p>
            <h2 className="section-title">The tools behind the work.</h2>
          </div>
          <p className="section-lead skills-title-reveal">
            I choose technology based on the product—not the trend. My core
            stack is built around modern React interfaces and structured
            Laravel applications.
          </p>
        </div>

        <div className="skills-grid mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="skill-group"
            >
              <span className="skill-index">0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tech-badge">{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="tech-strip" aria-label="Primary technologies">
          {techIcons.map(({ label, icon: Icon }) => (
            <div key={label} className="tech-icon">
              <Icon />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
