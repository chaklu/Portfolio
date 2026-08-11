import { Router } from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

const fallbackPortfolioData = {
  about: {
    name: "Chaudhary Hassan Abbas",
    professionalTitle: "Full Stack Engineer & AI Developer",
    shortBio: "I co-founded CallHQ.ai, building real-time voice AI for businesses.",
    longBio: "I am currently co-founder of CallHQ.ai, building real-time voice AI for businesses. I am a technologist at heart with strong business judgment—I enjoy going from product strategy to hands-on engineering. My background spans leadership at Adobe, founding Broki and CallHQ, and shipping full-stack products end to end.",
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
};

// GET /api/public/portfolio - Get complete portfolio payload in one fast call
router.get("/portfolio", async (_req, res) => {
  try {
    const [about, projects, skills, experience, services, socialLinks, resume] =
      await Promise.all([
        prisma.about.findFirst(),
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
      ]);

    return res.json({
      about: about || fallbackPortfolioData.about,
      projects: projects.length > 0 ? projects : fallbackPortfolioData.projects,
      skills: skills.length > 0 ? skills : fallbackPortfolioData.skills,
      experience: experience.length > 0 ? experience : fallbackPortfolioData.experience,
      services: services.length > 0 ? services : fallbackPortfolioData.services,
      socialLinks: socialLinks.length > 0 ? socialLinks : fallbackPortfolioData.socialLinks,
      resume: resume || fallbackPortfolioData.resume,
    });
  } catch (err) {
    console.warn("Database unreachable, serving default portfolio data fallback.");
    return res.json(fallbackPortfolioData);
  }
});

// GET /api/public/projects
router.get("/projects", async (_req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return res.json({ projects });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// GET /api/public/skills
router.get("/skills", async (_req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }],
    });
    return res.json({ skills });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch skills" });
  }
});

// GET /api/public/experience
router.get("/experience", async (_req, res) => {
  try {
    const experience = await prisma.experience.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return res.json({ experience });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch experience" });
  }
});

// GET /api/public/services
router.get("/services", async (_req, res) => {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }],
    });
    return res.json({ services });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch services" });
  }
});

// GET /api/public/about
router.get("/about", async (_req, res) => {
  try {
    const about = await prisma.about.findFirst();
    return res.json({ about });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch about info" });
  }
});

// GET /api/public/social-links
router.get("/social-links", async (_req, res) => {
  try {
    const socialLinks = await prisma.socialLink.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }],
    });
    return res.json({ socialLinks });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch social links" });
  }
});

// GET /api/public/resume
router.get("/resume", async (_req, res) => {
  try {
    const resume = await prisma.resume.findFirst({
      where: { isActive: true },
      orderBy: { updatedAt: "desc" },
    });
    return res.json({ resume });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch active resume" });
  }
});

// POST /api/public/contact - Visitor Submit Contact Message
router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    const newMessage = await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
      },
    });

    return res.status(201).json({
      message: "Your message has been sent successfully!",
      contact: newMessage,
    });
  } catch (err) {
    console.error("Contact submit error:", err);
    return res.status(500).json({ error: "Failed to send message. Please try again." });
  }
});

export default router;
