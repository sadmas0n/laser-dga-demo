import { Globe, MessageCircle, Send } from "lucide-react";
import { siteLinks } from "@/src/site-navigation";

/** Adaptation of the supplied footer for the existing static React/Vite site. */
export default function FooterSection() {
  return (
    <footer className="site-footer py-16 md:py-32">
      <div className="site-footer-inner mx-auto max-w-5xl px-6">
        <a
          href="./index.html"
          aria-label="Laser DGA home"
          className="site-footer-brand mx-auto block size-fit"
        >
          <img src="./assets/logo.webp" width="52" height="36" alt="" />
          <span>
            LASER <span>DGA</span>
          </span>
        </a>
        <nav
          className="site-footer-links my-8 flex flex-wrap justify-center gap-6 text-sm"
          aria-label="Footer navigation"
        >
          {siteLinks("en").map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="site-footer-contact">
          <span>Helsinki, Finland</span>
          <a href="mailto:market@laser-dga.com">market@laser-dga.com</a>
          <a href="tel:+358415820416">+358 (41) 582 0416</a>
        </div>
        <div className="site-footer-icons my-8 flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="https://laser-dga.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Original Laser DGA website"
          >
            <Globe size={22} aria-hidden="true" />
            <span>Original Laser DGA website</span>
          </a>
          <a
            href="https://www.linkedin.com/company/laser-sense-dga/mycompany/verification/?viewAsMember=true"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Laser DGA on LinkedIn"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5.2 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.5 9h3.4v12H3.5V9Zm5.6 0h3.3v1.6c.5-1 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.4V21h-3.4v-6.1c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.1V9Z" />
            </svg>
            <span>LinkedIn</span>
          </a>
          <a href="./contacts.html" aria-label="Enquiries — Contact the Laser DGA team">
            <MessageCircle size={22} aria-hidden="true" />
            <span>Enquiries</span>
          </a>
          <a href="mailto:market@laser-dga.com" aria-label="Email Laser DGA">
            <Send size={22} aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
        <div className="site-footer-meta">
          <span>
            © {new Date().getFullYear()} Laser DGA. Website demonstration
            concept.
          </span>
          <a id="privacy-button" href="./index.html#privacy">
            Demo privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
