import { usePortfolio } from "../context/PortfolioContext";

const About = () => {
  const { about, projects, skills } = usePortfolio();

  const aboutText =
    about?.longBio ||
    about?.shortBio ||
    "I am currently co-founder of CallHQ.ai, building real-time voice AI for businesses. I am a technologist at heart with strong business judgment. I enjoy going from product strategy to hands-on engineering, shipping full-stack products end to end.";

  const displayText = aboutText.replace(/\*\*(.*?)\*\*/g, "$1");
  const secondText = about?.secondParagraph?.replace(/\*\*(.*?)\*\*/g, "$1");
  const stats = [
    { label: "Experience", value: about?.heroStats?.experience || "3+ yrs" },
    { label: "Projects", value: about?.heroStats?.projects || `${Math.max(projects.length, 4)}+` },
    { label: "Technologies", value: about?.heroStats?.skills || `${Math.max(skills.length, 12)}+` },
  ];

  return (
    <section className="about-section section-container reveal-section" id="about">
      <div className="about-heading">
        <p className="eyebrow">{about?.eyebrow || "About Me"}</p>
        <h2>{about?.sectionTitle || "Building digital experiences that actually work."}</h2>
      </div>
      <div className="about-content">
        <p className="para">{displayText}</p>
        {secondText && <p>{secondText}</p>}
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
