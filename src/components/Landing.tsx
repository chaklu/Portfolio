import { usePortfolio } from "../context/PortfolioContext";
import { MdArrowDownward, MdArrowOutward } from "react-icons/md";

const splitName = (fullName: string): { firstName: string; lastName: string } => {
  const parts = fullName.trim().split(" ").filter(Boolean);
  if (parts.length <= 2) {
    return { firstName: parts[0] || "Chaudhary", lastName: parts[1] || "Hassan Abbas" };
  }
  return {
    firstName: parts.slice(0, 1).join(" "),
    lastName: parts.slice(1).join(" "),
  };
};

const Landing = () => {
  const { hero, about, resume, projects, skills } = usePortfolio();

  const heroData = hero ?? about;

  const name = heroData?.name ?? "Chaudhary Hassan Abbas";
  const title = heroData?.professionalTitle ?? "Full Stack Developer";
  const description =
    hero?.description ?? about?.shortBio ??
    "I build modern, scalable and high-performance web applications from idea to deployment.";
  const availability = (heroData?.availability ?? about?.availability) || "Available for work";
  const location = (heroData?.location ?? about?.location) || "Islamabad / Sargodha, Pakistan";
  const profileImage = (heroData?.profileImage ?? about?.profileImage) || "/images/profile.png";
  const resumeUrl = resume?.fileUrl ?? "/resume.pdf";
  const { firstName, lastName } = splitName(name);

  const heroStats = heroData?.heroStats
    ? [
        { label: "Projects", value: heroData.heroStats.projects || `${Math.max(projects.length, 4)}+` },
        { label: "Skills", value: heroData.heroStats.skills || `${Math.max(skills.length, 8)}+` },
        { label: "Experience", value: heroData.heroStats.experience || "3+ yrs" },
      ]
    : [
        { label: "Projects", value: `${Math.max(projects.length, 4)}+` },
        { label: "Skills", value: `${Math.max(skills.length, 8)}+` },
        { label: "Experience", value: "3+ yrs" },
      ];

  return (
    <section className="landing-section" id="landingDiv" aria-labelledby="hero-title">
      <div className="hero-bg-grid" aria-hidden="true"></div>
      <div className="landing-container section-container">
        <div className="landing-copy">
          <p className="eyebrow hero-availability">{availability}</p>
          <h1 id="hero-title">
            <span>Hi, I'm</span>
            {firstName}
            <strong>{lastName}</strong>
          </h1>
          <p className="hero-title-subtitle">{title}</p>
          <p className="hero-description">{description}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work" data-cursor="disable">
              Work With Me <MdArrowOutward />
            </a>
            <a
              className="btn btn-secondary"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              download
              data-cursor="disable"
            >
              Download CV <MdArrowDownward />
            </a>
          </div>
          <div className="hero-detail-row">
            <div>
              <p className="hero-detail-label">Location</p>
              <p className="hero-detail-value">{location}</p>
            </div>
            <div>
              <p className="hero-detail-label">Role</p>
              <p className="hero-detail-value">{title}</p>
            </div>
          </div>
        </div>

        <div className="hero-portrait-wrap" aria-label={`${name} profile photo`}>
          <div className="hero-portrait-aura" aria-hidden="true"></div>
          <div className="hero-portrait-frame">
            <img
              src={profileImage}
              alt={name}
              fetchPriority="high"
              decoding="async"
              onError={(event) => {
                event.currentTarget.src = "/images/profile.png";
              }}
            />
          </div>
          <div className="hero-stat-grid">
            {heroStats.map((stat) => (
              <article className="hero-stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landing;
