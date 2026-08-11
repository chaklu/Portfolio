import { Router, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { authenticateAdmin, AuthRequest } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

// Protect all admin routes with JWT middleware
router.use(authenticateAdmin);

// ── GET /api/admin/stats - Overview Metrics ──
router.get("/stats", async (_req, res) => {
  try {
    const [
      totalProjects,
      totalSkills,
      totalExperience,
      totalServices,
      totalMessages,
      unreadMessages,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.service.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
    ]);

    const recentProjects = await prisma.project.findMany({
      take: 3,
      orderBy: { createdAt: "desc" },
    });

    const recentMessages = await prisma.contactMessage.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    });

    return res.json({
      stats: {
        totalProjects,
        totalSkills,
        totalExperience,
        totalServices,
        totalMessages,
        unreadMessages,
      },
      recentProjects,
      recentMessages,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch admin stats" });
  }
});

// ── ABOUT CRUD ──
router.get("/about", async (_req, res) => {
  try {
    let about = await prisma.about.findFirst();
    if (!about) {
      about = await prisma.about.create({
        data: {
          name: "Chaudhary Hassan Abbas",
          professionalTitle: "Full Stack Engineer & AI Developer",
          shortBio: "Building real-time voice AI and full stack applications.",
          longBio: "Full stack engineer and co-founder of CallHQ.ai.",
        },
      });
    }
    return res.json({ about });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch about information" });
  }
});

router.put("/about", async (req, res) => {
  try {
    const existing = await prisma.about.findFirst();
    const data = req.body;

    let updated;
    if (existing) {
      updated = await prisma.about.update({
        where: { id: existing.id },
        data,
      });
    } else {
      updated = await prisma.about.create({ data });
    }

    return res.json({ message: "About information updated successfully", about: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update about information" });
  }
});

// ── PROJECTS CRUD ──
router.get("/projects", async (_req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return res.json({ projects });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch projects" });
  }
});

router.post("/projects", async (req, res) => {
  try {
    const {
      title,
      slug,
      category,
      description,
      image,
      link,
      githubUrl,
      role,
      overview,
      problem,
      solution,
      impact,
      tools,
      featured,
      status,
      displayOrder,
    } = req.body;

    if (!title || !description || !image || !link) {
      return res.status(400).json({ error: "Title, description, image URL, and live link are required." });
    }

    const generatedSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    const project = await prisma.project.create({
      data: {
        title,
        slug: generatedSlug,
        category: category || "Full Stack Project",
        description,
        image,
        link,
        githubUrl: githubUrl || null,
        role: role || "Full Stack Engineer",
        overview: overview || description,
        problem: problem || "Need for automated digital workflows.",
        solution: solution || "Engineered end-to-end digital application.",
        impact: impact || "Streamlined process and increased efficiency.",
        tools: tools || "React, TypeScript, Node.js",
        featured: featured ?? false,
        status: status || "PUBLISHED",
        displayOrder: Number(displayOrder) || 0,
      },
    });

    return res.status(201).json({ message: "Project created successfully", project });
  } catch (err) {
    console.error("Create project error:", err);
    return res.status(500).json({ error: "Failed to create project" });
  }
});

router.put("/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (data.displayOrder !== undefined) {
      data.displayOrder = Number(data.displayOrder);
    }

    const updated = await prisma.project.update({
      where: { id },
      data,
    });

    return res.json({ message: "Project updated successfully", project: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update project" });
  }
});

router.delete("/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.project.delete({ where: { id } });
    return res.json({ message: "Project deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete project" });
  }
});

// ── SKILLS CRUD ──
router.get("/skills", async (_req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return res.json({ skills });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch skills" });
  }
});

router.post("/skills", async (req, res) => {
  try {
    const { name, category, proficiency, icon, displayOrder, isActive } = req.body;

    if (!name || !category) {
      return res.status(400).json({ error: "Skill name and category are required." });
    }

    const skill = await prisma.skill.create({
      data: {
        name,
        category,
        proficiency: Number(proficiency) || 85,
        icon: icon || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    return res.status(201).json({ message: "Skill added successfully", skill });
  } catch (err) {
    return res.status(500).json({ error: "Failed to add skill" });
  }
});

router.put("/skills/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (data.proficiency !== undefined) data.proficiency = Number(data.proficiency);
    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.skill.update({
      where: { id },
      data,
    });

    return res.json({ message: "Skill updated successfully", skill: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update skill" });
  }
});

router.delete("/skills/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.skill.delete({ where: { id } });
    return res.json({ message: "Skill deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete skill" });
  }
});

// ── EXPERIENCE CRUD ──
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

router.post("/experience", async (req, res) => {
  try {
    const { company, position, description, startDate, endDate, isCurrent, companyLogo, displayOrder } = req.body;

    if (!company || !position || !description || !startDate) {
      return res.status(400).json({ error: "Company, position, description, and start date are required." });
    }

    const exp = await prisma.experience.create({
      data: {
        company,
        position,
        description,
        startDate,
        endDate: endDate || null,
        isCurrent: isCurrent ?? false,
        companyLogo: companyLogo || null,
        displayOrder: Number(displayOrder) || 0,
      },
    });

    return res.status(201).json({ message: "Experience entry added successfully", experience: exp });
  } catch (err) {
    return res.status(500).json({ error: "Failed to add experience entry" });
  }
});

router.put("/experience/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.experience.update({
      where: { id },
      data,
    });

    return res.json({ message: "Experience entry updated", experience: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update experience" });
  }
});

router.delete("/experience/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.experience.delete({ where: { id } });
    return res.json({ message: "Experience deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete experience" });
  }
});

// ── SERVICES CRUD ──
router.get("/services", async (_req, res) => {
  try {
    const services = await prisma.service.findMany({
      orderBy: [{ displayOrder: "asc" }],
    });
    return res.json({ services });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch services" });
  }
});

router.post("/services", async (req, res) => {
  try {
    const { title, subtitle, description, skills, icon, displayOrder, isActive } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: "Service title and description are required." });
    }

    const service = await prisma.service.create({
      data: {
        title,
        subtitle: subtitle || "Service Offering",
        description,
        skills: skills || "",
        icon: icon || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    return res.status(201).json({ message: "Service added successfully", service });
  } catch (err) {
    return res.status(500).json({ error: "Failed to add service" });
  }
});

router.put("/services/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.service.update({
      where: { id },
      data,
    });

    return res.json({ message: "Service updated successfully", service: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update service" });
  }
});

router.delete("/services/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.service.delete({ where: { id } });
    return res.json({ message: "Service deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete service" });
  }
});

// ── SOCIAL LINKS CRUD ──
router.get("/social-links", async (_req, res) => {
  try {
    const socialLinks = await prisma.socialLink.findMany({
      orderBy: [{ displayOrder: "asc" }],
    });
    return res.json({ socialLinks });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch social links" });
  }
});

router.post("/social-links", async (req, res) => {
  try {
    const { platform, url, icon, displayOrder, isActive } = req.body;

    if (!platform || !url) {
      return res.status(400).json({ error: "Platform name and URL are required." });
    }

    const socialLink = await prisma.socialLink.create({
      data: {
        platform,
        url,
        icon: icon || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    return res.status(201).json({ message: "Social link added successfully", socialLink });
  } catch (err) {
    return res.status(500).json({ error: "Failed to add social link" });
  }
});

router.put("/social-links/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.socialLink.update({
      where: { id },
      data,
    });

    return res.json({ message: "Social link updated", socialLink: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update social link" });
  }
});

router.delete("/social-links/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.socialLink.delete({ where: { id } });
    return res.json({ message: "Social link deleted" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete social link" });
  }
});

// ── CONTACT MESSAGES MANAGEMENT ──
router.get("/messages", async (_req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.json({ messages });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch contact messages" });
  }
});

router.put("/messages/:id/read", async (req, res) => {
  try {
    const { id } = req.params;
    const { isRead } = req.body;

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: isRead ?? true },
    });

    return res.json({ message: "Message status updated", contact: updated });
  } catch (err) {
    return res.status(500).json({ error: "Failed to update message status" });
  }
});

router.delete("/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.contactMessage.delete({ where: { id } });
    return res.json({ message: "Message deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete message" });
  }
});

// ── RESUME MANAGEMENT ──
router.get("/resume", async (_req, res) => {
  try {
    const resumes = await prisma.resume.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return res.json({ resumes });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch resumes" });
  }
});

router.post("/resume", async (req, res) => {
  try {
    const { title, fileUrl, isActive } = req.body;

    if (!fileUrl) {
      return res.status(400).json({ error: "Resume file URL is required." });
    }

    if (isActive) {
      await prisma.resume.updateMany({ data: { isActive: false } });
    }

    const resume = await prisma.resume.create({
      data: {
        title: title || "Resume",
        fileUrl,
        isActive: isActive ?? true,
      },
    });

    return res.status(201).json({ message: "Resume uploaded successfully", resume });
  } catch (err) {
    return res.status(500).json({ error: "Failed to upload resume entry" });
  }
});

router.put("/resume/:id/active", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.resume.updateMany({ data: { isActive: false } });

    const activeResume = await prisma.resume.update({
      where: { id },
      data: { isActive: true },
    });

    return res.json({ message: "Active resume updated", resume: activeResume });
  } catch (err) {
    return res.status(500).json({ error: "Failed to set active resume" });
  }
});

router.delete("/resume/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.resume.delete({ where: { id } });
    return res.json({ message: "Resume deleted" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete resume" });
  }
});

// ── MEDIA FILE UPLOAD ENDPOINT ──
router.post("/upload", upload.single("file"), (req: any, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    return res.json({
      message: "File uploaded successfully",
      fileUrl,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ error: "File upload failed" });
  }
});

export default router;
