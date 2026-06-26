import { useLayoutEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { HiOutlineCodeBracket, HiOutlineCube, HiOutlineRocketLaunch } from "react-icons/hi2";
import omar from "../images/my_photo4.jpeg";
import { gsap, ScrollTrigger } from "../lib/gsap";
import DownloadCV from "./DownloadCV";

const values = [
  {
    icon: HiOutlineCodeBracket,
    title: "Built for maintainability",
    text: "Clear structure, reusable components, and code that is easier to extend.",
  },
  {
    icon: HiOutlineCube,
    title: "Full-stack thinking",
    text: "Interfaces, APIs, authentication, and data flows designed as one product.",
  },
  {
    icon: HiOutlineRocketLaunch,
    title: "Focused on outcomes",
    text: "Practical solutions shaped around user needs and real business goals.",
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".about-title-reveal",
        { autoAlpha: 0, y: 64 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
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
        ".about-panel",
        { autoAlpha: 0, y: 72, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.05,
          stagger: 0.18,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".about-panels",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".value-card",
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".value-cards",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-shell border-y border-white/[0.06]">
      <div className="site-container py-24 sm:py-28">
        <div className="section-heading-grid">
          <div className="about-title-reveal">
            <p className="section-kicker">About me</p>
            <h2 className="section-title">
              From an idea to a product people can actually use.
            </h2>
          </div>
          <p className="section-lead about-title-reveal">
            I enjoy the whole path: understanding the problem, shaping the
            interface, building the backend, and polishing the details that make
            software feel dependable.
          </p>
        </div>

        <div className="about-panels mt-14 grid items-stretch gap-6 lg:grid-cols-[.78fr_1.22fr]">
          <div className="about-image-card about-panel">
            <img src={omar} alt="Omar working on a web project" loading="lazy" />
            <div className="about-image-caption">
              <span className="status-dot" />
              Based in Egypt · Open to remote work
            </div>
          </div>

          <div className="surface-card about-panel flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-lg leading-8 text-slate-300 sm:text-xl">
                I’m a Full Stack Developer focused on turning ideas into
                reliable web products. I work with Laravel, React, JavaScript,
                PHP, and MySQL to create responsive interfaces and maintainable
                systems—from e-commerce flows and dashboards to authentication
                and REST APIs.
              </p>
              <p className="mt-5 leading-7 text-slate-400">
                I’m especially interested in projects where thoughtful
                engineering can simplify a process, improve a customer
                experience, or help a business operate more effectively.
              </p>
            </div>

            <div className="value-cards mt-8 grid gap-3 sm:grid-cols-3">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="value-card">
                  <Icon className="text-xl text-cyan-300" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="text-link">
                Tell me about your project <FaArrowRight />
              </a>
              <DownloadCV className="button button-secondary button-compact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
