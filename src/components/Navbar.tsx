import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { MdClose, MdMenu } from "react-icons/md";
import { usePortfolio } from "../context/PortfolioContext";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const sectionLinks = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const { socialLinks, resume } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("landingDiv");

  const resumeUrl = resume?.fileUrl ?? "/resume.pdf";
  const githubLink =
    socialLinks.find((s) => s.platform.toLowerCase() === "github")?.url ??
    "https://github.com/chaklu";

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,
      speed: 1.15,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const handleResize = () => {
      ScrollSmoother.refresh(true);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      smoother?.kill();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const current = [...sectionLinks]
        .reverse()
        .find(({ id }) => {
          const element = document.getElementById(id);
          if (!element) return false;
          return element.getBoundingClientRect().top <= 140;
        });

      setActiveSection(current?.id ?? "landingDiv");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (section: string) => {
    const target = document.querySelector(section);
    if (target) {
      if (smoother && typeof smoother.scrollTo === "function") {
        try {
          if (typeof smoother.paused === "function" && smoother.paused()) {
            smoother.paused(false);
          }
          smoother.scrollTo(target, true, "top 88px");
        } catch {
          target.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <nav className="navbar-links" aria-label="Primary navigation">
          {sectionLinks.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={activeSection === section.id ? "nav-active" : ""}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(`#${section.id}`);
              }}
            >
              <HoverLinks text={section.label} />
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={resumeUrl}
            className="navbar-resume"
            data-cursor="disable"
            target="_blank"
            rel="noreferrer"
            download
          >
            CV
          </a>
          <a
            href="#contact"
            className="navbar-connect"
            data-cursor="disable"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
          >
            Let's Talk
          </a>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(true)}
            data-cursor="disable"
            aria-label="Open menu"
          >
            <MdMenu />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        <div className="mobile-menu-top">
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            data-cursor="disable"
            aria-label="Close menu"
          >
            <MdClose />
          </button>
        </div>
        <nav className="mobile-menu-nav" aria-label="Mobile navigation">
          {sectionLinks.map((section, index) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(`#${section.id}`);
              }}
              data-cursor="disable"
            >
              <span className="mobile-menu-index">0{index + 1}</span>
              {section.label}
            </a>
          ))}
          <a
            href={githubLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            data-cursor="disable"
          >
            <span className="mobile-menu-index">07</span>
            GitHub
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            download
            onClick={() => setMenuOpen(false)}
            data-cursor="disable"
          >
            <span className="mobile-menu-index">08</span>
            Download CV
          </a>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
