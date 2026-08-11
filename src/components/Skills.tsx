import { useEffect, useRef, useState } from "react";
import "./styles/Skills.css";
import { usePortfolio, SkillData } from "../context/PortfolioContext";
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { MdCode } from "react-icons/md";

type SkillCategory = {
  title: string;
  skills: { name: string; level: number }[];
};

const defaultCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "JavaScript", level: 95 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express", level: 90 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 88 },
      { name: "Prisma", level: 84 },
      { name: "Supabase", level: 82 },
    ],
  },
  {
    title: "Tools & DevOps",
    skills: [
      { name: "Git", level: 92 },
      { name: "Vercel", level: 90 },
      { name: "Docker", level: 75 },
    ],
  },
];

const iconMap: Record<string, JSX.Element> = {
  react: <SiReact />,
  typescript: <SiTypescript />,
  "next.js": <SiNextdotjs />,
  nextjs: <SiNextdotjs />,
  javascript: <SiJavascript />,
  "node.js": <SiNodedotjs />,
  nodejs: <SiNodedotjs />,
  express: <SiExpress />,
  postgresql: <SiPostgresql />,
  postgres: <SiPostgresql />,
  mongodb: <SiMongodb />,
  prisma: <SiPrisma />,
  supabase: <SiSupabase />,
  git: <SiGit />,
  docker: <SiDocker />,
  vercel: <SiVercel />,
};

const normalizeSkill = (name: string) => name.toLowerCase().trim();

const groupSkillsByCategory = (skills: SkillData[]): SkillCategory[] => {
  const map = new Map<string, { name: string; level: number }[]>();
  skills.forEach((skill) => {
    const category = skill.category || "Other";
    if (!map.has(category)) map.set(category, []);
    map.get(category)!.push({ name: skill.name, level: skill.proficiency ?? 80 });
  });
  return Array.from(map.entries()).map(([title, skills]) => ({ title, skills }));
};

const Skills = () => {
  const { skills: apiSkills, loading } = usePortfolio();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  const categories: SkillCategory[] =
    !loading && apiSkills.length > 0 ? groupSkillsByCategory(apiSkills) : defaultCategories;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills-section section-container reveal-section" id="skills" ref={sectionRef}>
      <div className="section-heading">
        <p className="eyebrow">Tech Stack</p>
        <h2>
          Tools I use to build
          <span> polished products</span>
        </h2>
      </div>
      <div className="skills-grid">
        {categories.map((category) => (
          <article className="skill-category" key={category.title}>
            <h3>{category.title}</h3>
            <div className="skill-list">
              {category.skills.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <span className="skill-icon">
                    {iconMap[normalizeSkill(skill.name)] ?? <MdCode />}
                  </span>
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <div className="skill-meter" aria-label={`${skill.name} proficiency`}>
                      <span style={{ transform: inView ? `scaleX(${skill.level / 100})` : "scaleX(0)" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
