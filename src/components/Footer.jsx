import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#05070a]">
      <div className="site-container flex flex-col items-center justify-between gap-5 py-8 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-semibold text-white">Omar Ramadan</p>
          <p className="mt-1 text-sm text-slate-500">
            Full Stack Developer · Laravel & React
          </p>
        </div>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Omar Ramadan. Built with React and attention to detail.
        </p>
        <div className="flex gap-2">
          <a href="https://github.com/or455510" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/omar-ramadan-4556b930a" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn"><FaLinkedinIn /></a>
        </div>
      </div>
    </footer>
  );
}
