import { useEffect, useRef } from "react";
import "./Contact.css";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("contact--visible");
          }
        });
      },
      { threshold: 0.15 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="section-index mono">CONTACT / 2026</div>
      <h2>
        LET'S BUILD
        <br />
        SOMETHING.
      </h2>
      <div className="contact-links mono">
        <a href="mailto:viero.eduardo@outlook.com">EMAIL ↗</a>
        <a
          href="https://github.com/vieroo"
          target="_blank"
          rel="noopener noreferrer"
        >
          GITHUB ↗
        </a>
        <a
          href="https://www.linkedin.com/in/eduardo-vidal-viero-39a934163/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINKEDIN ↗
        </a>
      </div>
    </section>
  );
}
