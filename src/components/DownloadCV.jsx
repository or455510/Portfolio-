import { useEffect, useState } from "react";
import { HiOutlineArrowDownTray } from "react-icons/hi2";

const cvPath = "/cv/Omar-Ramadan-CV.pdf";

export default function DownloadCV({ className = "button button-secondary" }) {
  const [status, setStatus] = useState("missing");

  useEffect(() => {
    let active = true;

    const checkCv = async () => {
      if (typeof fetch !== "function") {
        if (active) setStatus("missing");
        return;
      }

      try {
        const response = await fetch(cvPath, { method: "HEAD", cache: "no-store" });
        const contentType = response.headers.get("content-type") || "";
        if (active) {
          setStatus(response.ok && !contentType.includes("text/html") ? "available" : "missing");
        }
      } catch {
        if (active) setStatus("missing");
      }
    };

    checkCv();
    return () => {
      active = false;
    };
  }, []);

  if (status === "available") {
    return (
      <a href={cvPath} download="Omar-Ramadan-CV.pdf" className={className}>
        <HiOutlineArrowDownTray />
        Download CV
      </a>
    );
  }

  return (
    <span
      className={`${className} cv-button-unavailable`}
      role="status"
      title="CV coming soon. Add Omar-Ramadan-CV.pdf to public/cv."
      aria-label="Download CV unavailable until the PDF is added"
    >
      <HiOutlineArrowDownTray />
      CV coming soon
    </span>
  );
}
