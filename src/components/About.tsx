import "./styles/About.css";
import { usePortfolio } from "../context/PortfolioContext";

const About = () => {
  const { about, projects, skills } = usePortfolio();

  const aboutText =
    about?.longBio ||
    about?.shortBio ||
    "I am currently co-founder of CallHQ.ai, building real-time voice AI for businesses. I am a technologist at heart with strong business judgment. I enjoy going from product strategy to hands-on engineering, shipping full-stack products end to end.";

  const displayText = aboutText.replace(/\*\*(.*?)\*\*/g, "$1");
  const stats = [
    { label: "Experience", value: "3+ yrs" },
    { label: "Projects", value: `${Math.max(projects.length, 4)}+` },
    { label: "Technologies", value: `${Math.max(skills.length, 12)}+` },
  ];

  return (
    <section className="about-section section-container reveal-section" id="about">
      <div className="about-heading">
        <p className="eyebrow">About Me</p>
        <h2>Building digital experiences that actually work.</h2>
      </div>
      <div className="about-content">
        <p className="para">{displayText}</p>
        <p>
          I specialize in translating business goals into resilient product systems:
          responsive interfaces, API design, databases, integrations, and deployment
          workflows that are ready for real users.
        </p>
      </div>
      <div className="about-stats" aria-label="Portfolio highlights">
        {stats.map((stat) => (
          <article className="about-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default About;
