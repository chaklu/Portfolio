import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { fetchPortfolioData } from "../api/client";

// ─── Types ────────────────────────────────────────────────────────────────────

export type AboutData = {
  name: string;
  professionalTitle: string;
  shortBio: string;
  longBio: string;
  profileImage?: string;
  location?: string;
  email?: string;
  phone?: string;
  availability?: string;
  heroStats?: {
    projects: string;
    skills: string;
    experience: string;
  };
};

export type SkillData = {
  id?: string;
  name: string;
  category: string;
  proficiency: number;
  icon?: string;
};

export type ProjectData = {
  id?: string;
  title: string;
  category: string;
  tools: string;
  image: string;
  link: string;
  githubUrl?: string;
  role: string;
  overview: string;
  problem: string;
  solution: string;
  impact: string;
};

export type ExperienceData = {
  id?: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
};

export type ServiceData = {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string;
};

export type SocialLinkData = {
  id?: string;
  platform: string;
  url: string;
  icon?: string;
};

export type ResumeData = {
  id?: string;
  title: string;
  fileUrl: string;
  isActive?: boolean;
};

export type GithubSettingsData = {
  id?: string;
  username: string;
  repoCount: number;
  sectionTitle: string;
  isActive?: boolean;
};

export type TechStackData = {
  id?: string;
  name: string;
  imageUrl: string;
  displayOrder?: number;
  isActive?: boolean;
};

export type PortfolioContextType = {
  about: AboutData | null;
  skills: SkillData[];
  projects: ProjectData[];
  experience: ExperienceData[];
  services: ServiceData[];
  socialLinks: SocialLinkData[];
  resume: ResumeData | null;
  github: GithubSettingsData | null;
  techStack: TechStackData[];
  loading: boolean;
};

// ─── Default fallback values ───────────────────────────────────────────────────

const defaultAbout: AboutData = {
  name: "Chaudhary Hassan Abbas",
  professionalTitle: "Full Stack Engineer",
  shortBio: "Full Stack Engineer & AI Developer",
  longBio:
    "I am currently co-founder of CallHQ.ai, building real-time voice AI for businesses. I am a technologist at heart with strong business judgment—I enjoy going from product strategy to hands-on engineering.",
  heroStats: {
    projects: "4+",
    skills: "8+",
    experience: "3+ yrs",
  },
};

const defaultSocialLinks: SocialLinkData[] = [
  { platform: "GitHub", url: "https://github.com/chaklu/gympro-fyp.git" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/hassan01" },
];

const defaultResume: ResumeData = {
  title: "Resume",
  fileUrl: "/resume.pdf",
};

const defaultGithub: GithubSettingsData = {
  username: "chaklu",
  repoCount: 6,
  sectionTitle: "GitHub Activity",
  isActive: true,
};

const defaultTechStack: TechStackData[] = [
  { name: "React", imageUrl: "/images/react2.webp" },
  { name: "Next.js", imageUrl: "/images/next2.webp" },
  { name: "Node.js", imageUrl: "/images/node2.webp" },
  { name: "Express", imageUrl: "/images/express.webp" },
  { name: "MongoDB", imageUrl: "/images/mongo.webp" },
  { name: "MySQL", imageUrl: "/images/mysql.webp" },
  { name: "TypeScript", imageUrl: "/images/typescript.webp" },
  { name: "JavaScript", imageUrl: "/images/javascript.webp" },
];

// ─── Context ───────────────────────────────────────────────────────────────────

const PortfolioContext = createContext<PortfolioContextType>({
  about: defaultAbout,
  skills: [],
  projects: [],
  experience: [],
  services: [],
  socialLinks: defaultSocialLinks,
  resume: defaultResume,
  github: defaultGithub,
  techStack: defaultTechStack,
  loading: true,
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [about, setAbout] = useState<AboutData | null>(defaultAbout);
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [experience, setExperience] = useState<ExperienceData[]>([]);
  const [services, setServices] = useState<ServiceData[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLinkData[]>(defaultSocialLinks);
  const [resume, setResume] = useState<ResumeData | null>(defaultResume);
  const [github, setGithub] = useState<GithubSettingsData | null>(defaultGithub);
  const [techStack, setTechStack] = useState<TechStackData[]>(defaultTechStack);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolioData()
      .then((data) => {
        if (!data) return; // API offline — keep fallback defaults

        if (data.about) {
          setAbout(data.about);
        }
        if (data.skills && data.skills.length > 0) {
          setSkills(data.skills);
        }
        if (data.projects && data.projects.length > 0) {
          setProjects(data.projects);
        }
        if (data.experience && data.experience.length > 0) {
          setExperience(data.experience);
        }
        if (data.services && data.services.length > 0) {
          setServices(data.services);
        }
        if (data.socialLinks && data.socialLinks.length > 0) {
          setSocialLinks(data.socialLinks);
        }
        if (data.resume) {
          setResume(data.resume);
        }
        if (data.github) {
          setGithub(data.github);
        }
        if (data.techStack && data.techStack.length > 0) {
          setTechStack(data.techStack);
        }
      })
      .catch(() => {
        // Silently use fallback defaults on error
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{ about, skills, projects, experience, services, socialLinks, resume, github, techStack, loading }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const usePortfolio = () => useContext(PortfolioContext);
