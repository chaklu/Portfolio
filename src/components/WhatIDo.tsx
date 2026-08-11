import "./styles/WhatIDo.css";
import { usePortfolio } from "../context/PortfolioContext";
import { smoother } from "./Navbar";
import {
  MdArrowOutward,
  MdAutoFixHigh,
  MdCode,
  MdDevices,
  MdRocketLaunch,
  MdSchema,
  MdStorage,
} from "react-icons/md";

const scrollToContact = () => {
  const target = document.querySelector("#contact");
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
};

type ServiceItem = {
  title: string;
  subtitle: string;
  description: string;
  skills: string;
};

const defaultServices: ServiceItem[] = [
  {
    title: "Web Development",
    subtitle: "01",
    description:
      "Modern web applications with clean architecture, fast interfaces, and maintainable code.",
    skills: "React, TypeScript, Vite, Next.js",
  },
  {
    title: "Frontend Development",
    subtitle: "02",
    description:
      "Responsive, accessible UI implementation with polished interaction details and strong UX hierarchy.",
    skills: "Responsive UI, Animation, Accessibility",
  },
  {
    title: "Backend Development",
    subtitle: "03",
    description:
      "Production APIs, authentication flows, server-side logic, and integrations that scale beyond demos.",
    skills: "Node.js, Express, REST APIs, JWT",
  },
  {
    title: "API & Database",
    subtitle: "04",
    description:
      "Data models, Prisma workflows, PostgreSQL/Supabase integration, and reliable content systems.",
    skills: "Prisma, PostgreSQL, Supabase, MongoDB",
  },
  {
    title: "UI/UX Implementation",
    subtitle: "05",
    description:
      "Design-to-code execution that preserves visual intent while keeping the product practical and fast.",
    skills: "Design Systems, CSS, Motion",
  },
  {
    title: "Deployment & Integration",
    subtitle: "06",
    description:
      "Deployment pipelines, environment setup, third-party services, and handoff-ready production builds.",
    skills: "Vercel, CI/CD, Cloud, Integrations",
  },
];

const serviceIcons = [MdCode, MdDevices, MdSchema, MdStorage, MdAutoFixHigh, MdRocketLaunch];

const WhatIDo = () => {
  const { services, loading } = usePortfolio();

  const serviceList: ServiceItem[] =
    !loading && services.length > 0
      ? services.map((s) => ({
          title: s.title,
          subtitle: s.subtitle || "",
          description: s.description,
          skills: s.skills || "",
        }))
      : defaultServices;

  return (
    <section className="whatIDO section-container reveal-section" id="services">
      <div className="section-heading">
        <p className="eyebrow">What I Do</p>
        <h2>
          Development
          <span> To Deployment</span>
        </h2>
      </div>
      <div className="services-grid">
        {serviceList.map((service, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <article className="service-card" key={service.title + index}>
              <div className="service-card-top">
                <span className="service-number">{service.subtitle || `0${index + 1}`}</span>
                <span className="service-icon">
                  <Icon />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tags">
                {service.skills
                  .split(",")
                  .filter(Boolean)
                  .slice(0, 4)
                  .map((skill) => (
                    <span key={skill.trim()}>{skill.trim()}</span>
                  ))}
              </div>
              <MdArrowOutward className="service-arrow" aria-hidden="true" />
            </article>
          );
        })}
      </div>
      <div className="whatido-cta">
        <button
          className="whatido-cta-btn"
          onClick={scrollToContact}
          data-cursor="disable"
        >
          Let's Talk <MdArrowOutward />
        </button>
      </div>
    </section>
  );
};

export default WhatIDo;
