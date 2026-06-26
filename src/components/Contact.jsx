import emailjs from "@emailjs/browser";
import { useLayoutEffect, useRef, useState } from "react";
import { FaArrowRight, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineEnvelope, HiOutlinePaperAirplane } from "react-icons/hi2";
import { gsap, ScrollTrigger } from "../lib/gsap";

const initialForm = {
  from_name: "",
  from_email: "",
  from_subject: "",
  message: "",
};

const contactLinks = [
  {
    label: "Email",
    value: "or455510@gmail.com",
    href: "mailto:or455510@gmail.com",
    icon: HiOutlineEnvelope,
  },
  {
    label: "GitHub",
    value: "github.com/or455510",
    href: "https://github.com/or455510",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "Omar Ramadan",
    href: "https://www.linkedin.com/in/omar-ramadan-4556b930a",
    icon: FaLinkedinIn,
  },
];

const emailConfig = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || "service_93nofbn",
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "template_0n6rets",
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "p8ypLRlrAKz-mq9nm",
};

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const isDemoMode =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("demo") === "1";

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".contact-title-reveal",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.13,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".contact-panel",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".contact-panels",
            start: "top 85%",
            once: true,
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, []);

  const handleChange = ({ target }) => {
    setFormData((current) => ({ ...current, [target.name]: target.value }));
    if (errors[target.name]) {
      setErrors((current) => ({ ...current, [target.name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.from_name.trim().length < 2) nextErrors.from_name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.from_email)) {
      nextErrors.from_email = "Please enter a valid email address.";
    }
    if (formData.from_subject.trim().length < 3) nextErrors.from_subject = "Please add a short subject.";
    if (formData.message.trim().length < 15) nextErrors.message = "Please share a little more detail (15+ characters).";
    return nextErrors;
  };

  const sendEmail = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      setStatus({ type: "error", message: "Please check the highlighted fields." });
      return;
    }

    if (isDemoMode) {
      setStatus({
        type: "success",
        message: "Demo mode: form completed without sending an email.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Sending your message…" });
    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        formRef.current,
        { publicKey: emailConfig.publicKey }
      );
      setFormData(initialForm);
      setErrors({});
      setStatus({
        type: "success",
        message: "Message sent. Thanks for reaching out—I’ll reply as soon as possible.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: "The message could not be sent. Please email me directly at or455510@gmail.com.",
      });
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="section-shell contact-section">
      <div className="site-container contact-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker contact-title-reveal justify-center">Start a conversation</p>
          <h2 className="section-title contact-title-reveal mt-3">Have a project, opportunity, or collaboration in mind?</h2>
          <p className="section-lead contact-title-reveal mx-auto mt-5">
            Send me a message with a little context. I’ll get back to you as
            soon as possible with a clear next step.
          </p>
        </div>

        <div className="contact-panels mt-14 grid gap-5 lg:grid-cols-[.72fr_1.28fr]">
          <aside className="surface-card contact-panel p-6 sm:p-8">
            <span className="contact-icon"><HiOutlinePaperAirplane /></span>
            <h3 className="mt-6 text-2xl font-semibold">Let’s build something useful.</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              I’m open to freelance projects, full-time opportunities, and
              collaborations where quality and thoughtful execution matter.
            </p>

            <div className="mt-8 space-y-3">
              {contactLinks.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="contact-link-card"
                >
                  <Icon />
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                  <FaArrowRight />
                </a>
              ))}
            </div>
          </aside>

          <form
            ref={formRef}
            onSubmit={sendEmail}
            noValidate
            data-demo-mode={isDemoMode ? "true" : "false"}
            className="surface-card contact-panel p-6 sm:p-8"
          >
            <input type="hidden" name="to_email" value="or455510@gmail.com" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Your name"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                placeholder="e.g. Ahmed Hassan"
                error={errors.from_name}
                autoComplete="name"
              />
              <Field
                label="Email address"
                name="from_email"
                type="email"
                value={formData.from_email}
                onChange={handleChange}
                placeholder="you@example.com"
                error={errors.from_email}
                autoComplete="email"
              />
            </div>
            <div className="mt-5">
              <Field
                label="Subject"
                name="from_subject"
                value={formData.from_subject}
                onChange={handleChange}
                placeholder="What would you like to discuss?"
                error={errors.from_subject}
              />
            </div>
            <div className="mt-5">
              <label className="field-label" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the project, role, timeline, or idea…"
                className={`form-field min-h-36 resize-y ${errors.message ? "form-field-error" : ""}`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && <span id="message-error" className="field-error">{errors.message}</span>}
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="button button-primary min-w-40"
                disabled={status.type === "loading"}
              >
                {status.type === "loading" ? "Sending…" : "Send message"}
                <HiOutlinePaperAirplane />
              </button>
              <p
                className={`form-status ${
                  status.type === "success"
                    ? "form-status-success"
                    : status.type === "error"
                    ? "form-status-error"
                    : ""
                }`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", value, onChange, placeholder, error, ...props }) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label className="field-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`form-field ${error ? "form-field-error" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && <span id={errorId} className="field-error">{error}</span>}
    </div>
  );
}
