import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Database Seed...");

  // 1. Seed Admin
  const adminEmail = process.env.ADMIN_EMAIL || "admin@portfolio.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminPassword123!";
  const adminName = process.env.ADMIN_NAME || "Chaudhary Hassan Abbas";

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      passwordHash,
    },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log(`✅ Admin Account Seeded: ${admin.email}`);

// 2. Seed About
  const aboutCount = await prisma.about.count();
  if (aboutCount === 0) {
    await prisma.about.create({
      data: {
        name: "Chaudhary Hassan Abbas",
        professionalTitle: "Full Stack Engineer & AI Developer",
        shortBio: "I co-founded CallHQ.ai, building real-time voice AI for businesses. Technologist at heart with strong business judgment.",
        longBio: "I am currently co-founder of CallHQ.ai, building real-time voice AI for businesses. I am a technologist at heart with strong business judgment—I enjoy going from product strategy to hands-on engineering. My background spans leadership at Adobe, founding Broki and CallHQ, and shipping full-stack products end to end.",
        secondParagraph: "I specialize in translating business goals into resilient product systems: responsive interfaces, API design, databases, integrations, and deployment workflows that are ready for real users.",
        eyebrow: "About Me",
        sectionTitle: "Building digital experiences that actually work.",
        location: "Pakistan",
        email: "hassanabbas7710@gmail.com",
        phone: "+923000000000",
        availability: "Available for AI & Full-Stack Engineering Roles",
        profileImage: "/images/profile.png",
        heroStats: {
          projects: "4+",
          skills: "8+",
          experience: "3+ yrs",
        },
      },
    });
    console.log("✅ About Info Seeded");
  } else {
    // Fix legacy /images/profile.jpg reference (file lives at profile.png)
    const about = await prisma.about.findFirst();
    if (about && about.profileImage === "/images/profile.jpg") {
      await prisma.about.update({
        where: { id: about.id },
        data: { profileImage: "/images/profile.png" },
      });
      console.log("✅ About profileImage fixed -> /images/profile.png");
    }
  }

  // 2.5 Seed Hero (hero section on the landing page)
  const heroCount = await prisma.hero.count();
  if (heroCount === 0) {
    await prisma.hero.create({
      data: {
        name: "Chaudhary Hassan Abbas",
        professionalTitle: "Full Stack Engineer & AI Developer",
        description:
          "Full stack engineer and AI developer building production-ready web applications, voice AI platforms, and scalable systems.",
        availability: "Available for AI & Full-Stack Projects",
        location: "Pakistan",
        profileImage: "/images/profile.png",
        heroStats: {
          projects: "4+",
          skills: "8+",
          experience: "3+ yrs",
        },
        isActive: true,
        displayOrder: 1,
      },
    });
    console.log("✅ Hero Section Seeded");
  }

  // 3. Seed Projects
  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: "CallHQ",
          slug: "callhq",
          category: "Voice AI Calling Platform",
          description: "A real-time voice AI platform that automates customer calls, support, and conversions for businesses.",
          image: "/images/callhq.png",
          link: "https://callhq.ai",
          role: "Co-Founder & Full Stack Engineer",
          overview: "A real-time voice AI platform that automates customer calls, support, and conversions for businesses.",
          problem: "Companies juggle high call volumes with limited agents, resulting in long wait times, missed leads, and high operating costs.",
          solution: "I co-founded and engineered an AI calling platform that runs natural-language conversations out of the box, integrates with existing CRMs, and escalates to human agents whenever it matters.",
          impact: "Lowered cost-per-call, provided 24/7 coverage, and gave teams a measurable lift in answer rates and qualified conversions.",
          tools: "Voice AI, Calling Automation, CRM Integrations, Node.js, WebSockets",
          featured: true,
          status: "PUBLISHED",
          displayOrder: 1,
        },
        {
          title: "Whatsapp Automation",
          slug: "whatsapp-automation",
          category: "WABA Application",
          description: "A WhatsApp Business API application that automates notifications, campaigns, and support workflows at scale.",
          image: "/images/whatsapp.png",
          link: "https://whatsapp.callhq.ai",
          role: "Co-Founder & Full Stack Engineer",
          overview: "A WhatsApp Business API application that automates notifications, campaigns, and support workflows at scale.",
          problem: "Businesses struggle to reach customers personally at scale; SMS and email suffer from poor open rates and feel impersonal.",
          solution: "Built templated campaign delivery, workflow automation, and notification pipelines on the WhatsApp Business API.",
          impact: "Delivered markedly better engagement than email or SMS, with consistent branding and fully automated delivery.",
          tools: "WhatsApp Business API, Workflow Automation, Notifications, Node.js, Express",
          featured: true,
          status: "PUBLISHED",
          displayOrder: 2,
        },
        {
          title: "Broki",
          slug: "broki",
          category: "Real Estate Platform for FnB Industry",
          description: "A real estate marketplace that connects food & beverage brands with commercial spaces, from discovery to lead management.",
          image: "/images/broki.png",
          link: "https://broki.in",
          role: "Co-Founder & Full Stack Engineer",
          overview: "A real estate marketplace that connects food & beverage brands with commercial spaces, from discovery to lead management.",
          problem: "Restaurant and F&B operators lacked a dedicated channel to discover, compare, and secure commercial properties.",
          solution: "Shipped a property discovery and lead management platform with marketplace workflows tailored to the F&B industry.",
          impact: "Shortened the search-to-deal cycle for tenants and gave property owners a steady pipeline of qualified leads.",
          tools: "Property Discovery, Lead Management, Marketplace Workflows, React, MongoDB",
          featured: true,
          status: "PUBLISHED",
          displayOrder: 3,
        },
        {
          title: "Orrdr.com",
          slug: "orrdr",
          category: "Ecommerce Platform and Mobile App",
          description: "An end-to-end e-commerce platform with a companion mobile app for seamless multi-channel retail.",
          image: "/images/orrdr.png",
          link: "https://orrdr.com",
          role: "Co-Founder & Full Stack Engineer",
          overview: "An end-to-end e-commerce platform with a companion mobile app for seamless multi-channel retail.",
          problem: "Merchants needed a unified commerce experience across web and mobile without juggling separate tools and data.",
          solution: "Designed and built a complete e-commerce stack with order management, backed by a native-feeling mobile experience.",
          impact: "Gave merchants a single source of truth for catalog, inventory, and fulfilment across every channel.",
          tools: "Ecommerce, Mobile Experience, Order Management, React Native, Node.js",
          featured: true,
          status: "PUBLISHED",
          displayOrder: 4,
        },
      ],
    });
    console.log("✅ Projects Seeded");
  }

  // 4. Seed Skills
  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    await prisma.skill.createMany({
      data: [
        { name: "React", category: "Frontend", proficiency: 95, displayOrder: 1 },
        { name: "TypeScript", category: "Frontend", proficiency: 90, displayOrder: 2 },
        { name: "Next.js", category: "Frontend", proficiency: 85, displayOrder: 3 },
        { name: "JavaScript", category: "Frontend", proficiency: 95, displayOrder: 4 },
        { name: "CSS / Responsive UI", category: "Frontend", proficiency: 85, displayOrder: 5 },

        { name: "Node.js", category: "Backend & Data", proficiency: 92, displayOrder: 6 },
        { name: "Express / REST APIs", category: "Backend & Data", proficiency: 90, displayOrder: 7 },
        { name: "Python", category: "Backend & Data", proficiency: 80, displayOrder: 8 },
        { name: "PostgreSQL", category: "Backend & Data", proficiency: 85, displayOrder: 9 },
        { name: "MongoDB", category: "Backend & Data", proficiency: 88, displayOrder: 10 },

        { name: "LLMs & Agents", category: "AI & Automation", proficiency: 86, displayOrder: 11 },
        { name: "Voice AI / Real-time", category: "AI & Automation", proficiency: 85, displayOrder: 12 },
        { name: "Workflow Automation", category: "AI & Automation", proficiency: 82, displayOrder: 13 },
        { name: "CRM Integrations", category: "AI & Automation", proficiency: 84, displayOrder: 14 },

        { name: "Vercel", category: "Cloud & DevOps", proficiency: 90, displayOrder: 15 },
        { name: "Docker", category: "Cloud & DevOps", proficiency: 75, displayOrder: 16 },
        { name: "CI/CD", category: "Cloud & DevOps", proficiency: 72, displayOrder: 17 },
        { name: "Cloud Infrastructure", category: "Cloud & DevOps", proficiency: 70, displayOrder: 18 },
      ],
    });
    console.log("✅ Skills Seeded");
  }

  // 5. Seed Services (What I Do)
  const serviceCount = await prisma.service.count();
  if (serviceCount === 0) {
    await prisma.service.createMany({
      data: [
        {
          title: "AI & AUTOMATION",
          subtitle: "Workflow Intelligence for Organizations",
          description: "AI specialist helping organizations automate workflows—internal ops and customer-facing—so teams ship faster with less manual work.",
          skills: "LLMs & agents, Workflow design, Integrations, Product strategy",
          displayOrder: 1,
        },
        {
          title: "BUILD & SCALE",
          subtitle: "Shipping AI in Production",
          description: "I build the systems behind it: APIs, data, voice/real-time, and full-stack products—production-ready, not slide decks.",
          skills: "Node.js, Python, REST & real-time APIs, PostgreSQL, MongoDB, React, Cloud & infra",
          displayOrder: 2,
        },
      ],
    });
    console.log("✅ Services Seeded");
  }

  // 6. Seed Social Links
  const socialCount = await prisma.socialLink.count();
  if (socialCount === 0) {
    await prisma.socialLink.createMany({
      data: [
        { platform: "GitHub", url: "https://github.com/chaklu/gympro-fyp.git", displayOrder: 1 },
        { platform: "LinkedIn", url: "https://www.linkedin.com/in/hassan01", displayOrder: 2 },
        { platform: "Email", url: "mailto:hassanabbas7710@gmail.com", displayOrder: 3 },
      ],
    });
    console.log("✅ Social Links Seeded");
  }

  // 7. Seed Resume
  const resumeCount = await prisma.resume.count();
  if (resumeCount === 0) {
    await prisma.resume.create({
      data: {
        title: "Chaudhary Hassan Abbas - Resume",
        fileUrl: "/resume.pdf",
        isActive: true,
      },
    });
    console.log("✅ Resume Seeded");
  }

  // 8. Seed GitHub Settings
  const githubCount = await prisma.githubSettings.count();
  if (githubCount === 0) {
    await prisma.githubSettings.create({
      data: {
        username: "chaklu",
        repoCount: 6,
        selectedRepos: ["Portfolio", "ai-saas", "gympro-fyp", "twitter", "ziel-global"],
        sectionTitle: "GitHub Activity",
        isActive: true,
      },
    });
    console.log("✅ GitHub Settings Seeded");
  }

  // 9. Seed Tech Stack
  const techCount = await prisma.techStack.count();
  if (techCount === 0) {
    await prisma.techStack.createMany({
      data: [
        { name: "React", imageUrl: "/images/react2.webp", displayOrder: 1 },
        { name: "Next.js", imageUrl: "/images/next2.webp", displayOrder: 2 },
        { name: "Node.js", imageUrl: "/images/node2.webp", displayOrder: 3 },
        { name: "Express", imageUrl: "/images/express.webp", displayOrder: 4 },
        { name: "MongoDB", imageUrl: "/images/mongo.webp", displayOrder: 5 },
        { name: "MySQL", imageUrl: "/images/mysql.webp", displayOrder: 6 },
        { name: "TypeScript", imageUrl: "/images/typescript.webp", displayOrder: 7 },
        { name: "JavaScript", imageUrl: "/images/javascript.webp", displayOrder: 8 },
      ],
    });
    console.log("✅ Tech Stack Seeded");
  }

  console.log("🚀 Database Seeding Complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
