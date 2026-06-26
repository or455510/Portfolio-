import { useLayoutEffect, useRef } from "react";
import { FaArrowRight, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { SiLaravel, SiMysql, SiReact } from "react-icons/si";
import omar from "../images/my_photo3.jpeg";
import { gsap, ScrollTrigger } from "../lib/gsap";
import DownloadCV from "./DownloadCV";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/or455510",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/omar-ramadan-4556b930a",
    icon: FaLinkedinIn,
  },
  {
    label: "Email",
    href: "mailto:or455510@gmail.com",
    icon: HiOutlineMail,
  },
];

export default function Home() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        gsap.set([".hero-reveal", ".hero-visual"], { clearProps: "all" });
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero-reveal", {
          autoAlpha: 0,
          y: 28,
          duration: 0.8,
          stagger: 0.1,
        })
        .from(".hero-visual", {
          autoAlpha: 0,
          scale: 0.95,
          y: 20,
          duration: 1,
        }, "-=0.55");

      const media = gsap.matchMedia();
      media.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
        },
        (context) => {
          const travel = context.conditions.desktop ? -70 : -28;
          gsap.to(".hero-parallax", {
            y: travel,
            rotateZ: context.conditions.desktop ? -1.5 : -0.5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: context.conditions.desktop ? 0.8 : 0.45,
            },
          });
          gsap.to(".code-window", {
            rotateY: context.conditions.desktop ? -3 : 0,
            rotateX: context.conditions.desktop ? -2 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
          gsap.to(".profile-ring", {
            rotate: 210,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: context.conditions.desktop ? 1 : 0.5,
            },
          });
          gsap.to(".profile-orbit", {
            rotateY: context.conditions.desktop ? 10 : 4,
            rotateX: context.conditions.desktop ? -6 : -2,
            ease: "none",
            transformPerspective: 900,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      );

      ScrollTrigger.refresh();
      return () => media.revert();
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="home" className="hero-section section-shell">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="site-container relative z-10 grid min-h-[calc(100vh-72px)] items-center gap-14 py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
        <div className="max-w-3xl">
          <div className="eyebrow hero-reveal">
            <span className="status-dot" />
            Available for selected opportunities
          </div>

          <h1 className="hero-title hero-reveal">
            I build web products that are{" "}
            <span className="gradient-text">clear, fast, and ready to grow.</span>
          </h1>

          <p className="hero-copy hero-reveal">
            I’m <strong>Omar Ramadan</strong>, a Full Stack Developer building
            scalable Laravel and React applications—with a focus on e-commerce,
            thoughtful interfaces, and reliable backend architecture.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="button button-primary">
              View projects <FaArrowRight />
            </a>
            <a href="#contact" className="button button-secondary">
              Let’s work together
            </a>
            <DownloadCV />
          </div>

          <div className="hero-reveal mt-9 flex items-center gap-3">
            <span className="text-sm text-slate-500">Find me on</span>
            <div className="h-px w-8 bg-white/10" />
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="social-link"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual hero-parallax">
          <div className="code-window">
            <div className="code-window-bar">
              <div className="flex gap-1.5">
                <span />
                <span />
                <span />
              </div>
              <span>omar.dev</span>
            </div>
            <div className="code-window-body">
              <p><span className="code-purple">const</span> developer = {"{"}</p>
              <p className="pl-5">name: <span className="code-green">"Omar Ramadan"</span>,</p>
              <p className="pl-5">craft: [<span className="code-green">"Laravel"</span>, <span className="code-green">"React"</span>],</p>
              <p className="pl-5">focus: <span className="code-green">"Useful products"</span>,</p>
              <p className="pl-5">status: <span className="code-blue">"Building"</span></p>
              <p>{"};"}</p>
            </div>
          </div>

          <div className="profile-orbit">
            <div className="profile-ring" />
            <img src={omar} alt="Omar Ramadan" className="profile-image" />
            <span className="orbit-badge orbit-react"><SiReact /></span>
            <span className="orbit-badge orbit-laravel"><SiLaravel /></span>
            <span className="orbit-badge orbit-mysql"><SiMysql /></span>
          </div>

          <div className="hero-proof">
            <span className="proof-number">10+</span>
            <span>Projects built across frontend and backend</span>
          </div>
        </div>
      </div>
    </section>
  );
}
