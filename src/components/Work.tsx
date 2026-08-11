import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import {
  MdArrowBack,
  MdArrowForward,
  MdArrowOutward,
} from "react-icons/md";
import { FaGithub } from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";

type Project = {
  title: string;
  category: string;
  tools: string;
  image: string;
  link: string;
  github?: string;
  role: string;
  overview: string;
  problem: string;
  solution: string;
  impact: string;
};

const defaultProjects: Project[] = [
  {
    title: "CallHQ",
    category: "Voice AI Calling Platform",
    tools: "Voice AI, Calling Automation, CRM Integrations",
    image: "/images/callhq.png",
    link: "https://callhq.ai",
    role: "Co-Founder & Full Stack Engineer",
    overview:
      "A real-time voice AI platform that automates customer calls, support, and conversions for businesses.",
    problem:
      "Companies juggle high call volumes with limited agents, resulting in long wait times, missed leads, and high operating costs.",
    solution:
      "I co-founded and engineered an AI calling platform that runs natural-language conversations out of the box, integrates with existing CRMs, and escalates to human agents whenever it matters.",
    impact:
      "Lowered cost-per-call, provided 24/7 coverage, and gave teams a measurable lift in answer rates and qualified conversions.",
  },
  {
    title: "Whatsapp Automation",
    category: "WABA Application",
    tools: "WhatsApp Business API, Workflow Automation, Notifications",
    image: "/images/whatsapp.png",
    link: "https://whatsapp.callhq.ai",
    role: "Co-Founder & Full Stack Engineer",
    overview:
      "A WhatsApp Business API application that automates notifications, campaigns, and support workflows at scale.",
    problem:
      "Businesses struggle to reach customers personally at scale; SMS and email suffer from poor open rates and feel impersonal.",
    solution:
      "Built templated campaign delivery, workflow automation, and notification pipelines on the WhatsApp Business API.",
    impact:
      "Delivered markedly better engagement than email or SMS, with consistent branding and fully automated delivery.",
  },
  {
    title: "Broki",
    category: "Real Estate Platform for FnB Industry",
    tools: "Property Discovery, Lead Management, Marketplace Workflows",
    image: "/images/broki.png",
    link: "https://broki.in",
    role: "Co-Founder & Full Stack Engineer",
    overview:
      "A real estate marketplace that connects food & beverage brands with commercial spaces, from discovery to lead management.",
    problem:
      "Restaurant and F&B operators lacked a dedicated channel to discover, compare, and secure commercial properties.",
    solution:
      "Shipped a property discovery and lead management platform with marketplace workflows tailored to the F&B industry.",
    impact:
      "Shortened the search-to-deal cycle for tenants and gave property owners a steady pipeline of qualified leads.",
  },
  {
    title: "Orrdr.com",
    category: "Ecommerce Platform and Mobile App",
    tools: "Ecommerce, Mobile Experience, Order Management",
    image: "/images/orrdr.png",
    link: "https://orrdr.com",
    role: "Co-Founder & Full Stack Engineer",
    overview:
      "An end-to-end e-commerce platform with a companion mobile app for seamless multi-channel retail.",
    problem:
      "Merchants needed a unified commerce experience across web and mobile without juggling separate tools and data.",
    solution:
      "Designed and built a complete e-commerce stack with order management, backed by a native-feeling mobile experience.",
    impact:
      "Gave merchants a single source of truth for catalog, inventory, and fulfilment across every channel.",
  },
];

const Work = () => {
  const { projects: apiProjects, loading } = usePortfolio();

  const projectsList: Project[] =
    !loading && apiProjects.length > 0
      ? apiProjects.map((p) => ({
          title: p.title,
          category: p.category || "Full Stack Project",
          tools: p.tools || "React, Node.js",
          image: p.image,
          link: p.link,
          github: p.githubUrl || undefined,
          role: p.role || "Full Stack Engineer",
          overview: p.overview || "",
          problem: p.problem || "Need for automated digital workflows.",
          solution: p.solution || "Engineered end-to-end digital application.",
          impact: p.impact || "Streamlined process and increased efficiency.",
        }))
      : defaultProjects;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projectsList.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide, projectsList.length]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projectsList.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide, projectsList.length]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-heading">
          <p className="eyebrow">Latest Projects</p>
          <h2>
            Portfolio to <span>Explore</span>
          </h2>
          <p className="work-subtitle">Built with precision and purpose for ambitious teams.</p>
        </div>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projectsList.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <p className="carousel-role">{project.role}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        {project.overview && (
                          <p className="carousel-overview">{project.overview}</p>
                        )}
                        <div className="carousel-actions">
                          <a
                            className="carousel-btn carousel-btn-live"
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            data-cursor="disable"
                          >
                            Live Site <MdArrowOutward />
                          </a>
                          {project.github && (
                            <a
                              className="carousel-btn carousel-btn-github"
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="disable"
                            >
                              <FaGithub /> GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projectsList.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;