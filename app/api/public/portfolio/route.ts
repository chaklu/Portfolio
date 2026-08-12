import { NextResponse } from "next/server";
import { prisma } from "@lib/prisma";

export const dynamic = "force-dynamic";

const fallbackPortfolioData = {
  hero: {
    name: "Chaudhary Hassan Abbas",
    professionalTitle: "Full Stack Engineer & AI Developer",
    description:
      "Full stack engineer and AI developer building production-ready web applications, voice AI platforms, and scalable systems.",
    availability: "Available for AI & Full-Stack Projects",
    location: "Pakistan",
    profileImage: "/images/profile.png",
    heroStats: { projects: "4+", skills: "8+", experience: "3+ yrs" },
    isActive: true,
  },
  about: {
    name: "Chaudhary Hassan Abbas",
    professionalTitle: "Full Stack Engineer & AI Developer",
    shortBio: "I co-founded CallHQ.ai, building real-time voice AI for businesses.",
    longBio: "I am currently co-founder of CallHQ.ai, building real-time voice AI for businesses. I am a technologist at heart with strong business judgmentâ€”I enjoy going from product strategy to hands-on engineering. My background spans leadership at Adobe, founding Broki and CallHQ, and shipping full-stack products end to end.",
    secondParagraph: "I specialize in translating business goals into resilient product systems: responsive interfaces, API design, databases, integrations, and deployment workflows that are ready for real users.",
    eyebrow: "About Me",
    sectionTitle: "Building digital experiences that actually work.",
    heroStats: { projects: "4+", skills: "8+", experience: "3+ yrs" },
  },
  projects: [
    {
      id: "1",
      title: "CallHQ",
      category: "Voice AI Calling Platform",
      description: "A real-time voice AI platform that automates customer calls, support, and conversions for businesses.",
      image: "/images/callhq.png",
      link: "https://callhq.ai",
      role: "Co-Founder & Full Stack Engineer",
      overview: "A real-time voice AI platform that automates customer calls, support, and conversions for businesses.",
      problem: "Companies juggle high call volumes with limited agents.",
      solution: "Engineered an AI calling platform that runs natural-language conversations.",
      impact: "Lowered cost-per-call and provided 24/7 coverage.",
      tools: "Voice AI, Calling Automation, CRM Integrations",
      featured: true,
      status: "PUBLISHED",
    },
    {
      id: "2",
      title: "Whatsapp Automation",
      category: "WABA Application",
      description: "A WhatsApp Business API application that automates notifications and campaigns.",
      image: "/images/whatsapp.png",
      link: "https://whatsapp.callhq.ai",
      role: "Co-Founder & Full Stack Engineer",
      overview: "A WhatsApp Business API application that automates notifications at scale.",
      problem: "SMS and email suffer from poor open rates.",
      solution: "Built templated campaign delivery and notification pipelines.",
      impact: "Delivered markedly better engagement than email or SMS.",
      tools: "WhatsApp Business API, Workflow Automation",
      featured: true,
      status: "PUBLISHED",
    },
  ],
  skills: [
    { name: "React", category: "Frontend", proficiency: 95 },
    { name: "TypeScript", category: "Frontend", proficiency: 90 },
    { name: "Node.js", category: "Backend & Data", proficiency: 92 },
    { name: "PostgreSQL", category: "Backend & Data", proficiency: 85 },
  ],
  experience: [
    {
      company: "CallHQ.ai",
      position: "Co-Founder & Full Stack Engineer",
      startDate: "2023",
      isCurrent: true,
      description: "Building CallHQ.ai, a voice AI platform for automating customer calls.",
    },
    {
      company: "Adobe",
      position: "Senior Lead Software Engineer",
      startDate: "2017",
      endDate: "2023",
      description: "Internationalization and localization for Adobe Technical Communication Suite.",
    },
  ],
  services: [
    {
      title: "AI & AUTOMATION",
      subtitle: "Workflow Intelligence for Organizations",
      description: "AI specialist helping organizations automate workflows.",
      skills: "LLMs & agents, Workflow design, Integrations",
    },
    {
      title: "BUILD & SCALE",
      subtitle: "Shipping AI in Production",
      description: "I build the systems behind it: APIs, data, voice/real-time, and full-stack products.",
      skills: "Node.js, Python, REST APIs, PostgreSQL, React",
    },
  ],
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/chaklu/gympro-fyp.git" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/hassan01" },
  ],
  resume: { fileUrl: "/resume.pdf", title: "Resume" },
  github: {
    username: "chaklu",
    repoCount: 6,
    selectedRepos: ["Portfolio", "ai-saas", "gympro-fyp", "twitter", "ziel-global"],
    sectionTitle: "GitHub Activity",
    isActive: true,
  },
  techStack: [
    { name: "React", imageUrl: "/images/react2.webp" },
    { name: "Next.js", imageUrl: "/images/next2.webp" },
    { name: "Node.js", imageUrl: "/images/node2.webp" },
    { name: "Express", imageUrl: "/images/express.webp" },
    { name: "MongoDB", imageUrl: "/images/mongo.webp" },
    { name: "MySQL", imageUrl: "/images/mysql.webp" },
    { name: "TypeScript", imageUrl: "/images/typescript.webp" },
    { name: "JavaScript", imageUrl: "/images/javascript.webp" },
  ],
};

// GET /api/public/portfolio - Get complete portfolio payload in one fast call
export async function GET() {
  try {
    const [about, hero, projects, skills, experience, services, socialLinks, resume, github, techStack] =
      await Promise.all([
        prisma.about.findFirst(),
        prisma.hero.findFirst({
          where: { isActive: true },
          orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
        }),
        prisma.project.findMany({
          where: { status: "PUBLISHED" },
          orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.skill.findMany({
          where: { isActive: true },
          orderBy: [{ displayOrder: "asc" }],
        }),
        prisma.experience.findMany({
          orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.service.findMany({
          where: { isActive: true },
          orderBy: [{ displayOrder: "asc" }],
        }),
        prisma.socialLink.findMany({
          where: { isActive: true },
          orderBy: [{ displayOrder: "asc" }],
        }),
        prisma.resume.findFirst({
          where: { isActive: true },
          orderBy: { updatedAt: "desc" },
        }),
        prisma.githubSettings.findFirst(),
        prisma.techStack.findMany({
          where: { isActive: true },
          orderBy: [{ displayOrder: "asc" }],
        }),
      ]);

    const body = {
      hero: hero || fallbackPortfolioData.hero,
      about: about || fallbackPortfolioData.about,
      projects: projects.length > 0 ? projects : fallbackPortfolioData.projects,
      skills: skills.length > 0 ? skills : fallbackPortfolioData.skills,
      experience: experience.length > 0 ? experience : fallbackPortfolioData.experience,
      services: services.length > 0 ? services : fallbackPortfolioData.services,
      socialLinks: socialLinks.length > 0 ? socialLinks : fallbackPortfolioData.socialLinks,
      resume: resume || fallbackPortfolioData.resume,
      github: github || fallbackPortfolioData.github,
      techStack: techStack.length > 0 ? techStack : fallbackPortfolioData.techStack,
    };

    return NextResponse.json(body);
  } catch (err) {
    console.warn("Database unreachable, serving default portfolio data fallback.");
    return NextResponse.json(fallbackPortfolioData);
  }
}
