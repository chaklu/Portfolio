import "./styles/Career.css";
import { usePortfolio } from "../context/PortfolioContext";

const defaultExp = [
  {
    position: "Full Stack Developer",
    company: "Independent / Product Builds",
    startDate: "2024",
    isCurrent: true,
    description:
      "Building modern web applications, CMS-backed portfolios, API integrations, and deployment-ready product experiences.",
  },
  {
    position: "Developer & Automation Builder",
    company: "Client Projects",
    startDate: "2023",
    endDate: "2024",
    isCurrent: false,
    description:
      "Delivered responsive interfaces, backend APIs, database workflows, and automation features for real business use cases.",
  },
  {
    position: "Software Engineering Learner",
    company: "Full Stack Foundations",
    startDate: "2022",
    endDate: "2023",
    isCurrent: false,
    description:
      "Built strong foundations across JavaScript, React, Node.js, databases, Git, and production deployment workflows.",
  },
];

const Career = () => {
  const { experience, loading } = usePortfolio();
  const expList = !loading && experience.length > 0 ? experience : defaultExp;

  return (
    <section className="career-section section-container reveal-section" id="experience">
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>
          Career timeline
          <span> and product work</span>
        </h2>
      </div>
      <div className="career-timeline-list">
        {expList.map((item, index) => (
          <article className="career-info-box" key={item.company + index}>
            <div className="career-date">
              {item.isCurrent ? "Now" : `${item.startDate} - ${item.endDate || "Present"}`}
            </div>
            <div className="career-dot" aria-hidden="true"></div>
            <div className="career-card">
              <h3>{item.position}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Career;
