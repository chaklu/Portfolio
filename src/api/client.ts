const API_BASE = "/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("admin_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// ── PUBLIC API CALLS ──
export async function fetchPortfolioData() {
  try {
    const res = await fetch(`${API_BASE}/public/portfolio`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch public portfolio data");
    return await res.json();
  } catch (err) {
    console.warn("Public API offline or unreachable, using fallback local data:", err);
    return null;
  }
}

export async function sendContactMessage(name: string, email: string, message: string) {
  const res = await fetch(`${API_BASE}/public/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to send message");
  return data;
}

// ── AUTH API CALLS ──
export async function loginAdmin(email: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Invalid credentials");
  if (data.token) {
    localStorage.setItem("admin_token", data.token);
  }
  return data;
}

export async function fetchAdminMe() {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Authentication session expired");
  return data;
}

// ── ADMIN API CALLS ──
export async function fetchAdminStats() {
  const res = await fetch(`${API_BASE}/admin/stats`, { headers: getAuthHeaders() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load dashboard stats");
  return data;
}

// About
export async function fetchAdminAbout() {
  const res = await fetch(`${API_BASE}/admin/about`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function updateAdminAbout(aboutData: any) {
  const res = await fetch(`${API_BASE}/admin/about`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(aboutData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update about section");
  return data;
}

// Hero
export async function fetchAdminHeroes() {
  const res = await fetch(`${API_BASE}/admin/hero`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminHero(heroData: any) {
  const res = await fetch(`${API_BASE}/admin/hero`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(heroData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add hero section");
  return data;
}

export async function updateAdminHero(id: string, heroData: any) {
  const res = await fetch(`${API_BASE}/admin/hero/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(heroData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update hero section");
  return data;
}

export async function deleteAdminHero(id: string) {
  const res = await fetch(`${API_BASE}/admin/hero/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete hero section");
  return data;
}

// Projects
export async function fetchAdminProjects() {
  const res = await fetch(`${API_BASE}/admin/projects`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminProject(projectData: any) {
  const res = await fetch(`${API_BASE}/admin/projects`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(projectData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to create project");
  return data;
}

export async function updateAdminProject(id: string, projectData: any) {
  const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(projectData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update project");
  return data;
}

export async function deleteAdminProject(id: string) {
  const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete project");
  return data;
}

// Skills
export async function fetchAdminSkills() {
  const res = await fetch(`${API_BASE}/admin/skills`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminSkill(skillData: any) {
  const res = await fetch(`${API_BASE}/admin/skills`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(skillData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add skill");
  return data;
}

export async function updateAdminSkill(id: string, skillData: any) {
  const res = await fetch(`${API_BASE}/admin/skills/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(skillData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update skill");
  return data;
}

export async function deleteAdminSkill(id: string) {
  const res = await fetch(`${API_BASE}/admin/skills/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete skill");
  return data;
}

// Experience
export async function fetchAdminExperience() {
  const res = await fetch(`${API_BASE}/admin/experience`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminExperience(expData: any) {
  const res = await fetch(`${API_BASE}/admin/experience`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(expData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add experience");
  return data;
}

export async function updateAdminExperience(id: string, expData: any) {
  const res = await fetch(`${API_BASE}/admin/experience/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(expData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update experience");
  return data;
}

export async function deleteAdminExperience(id: string) {
  const res = await fetch(`${API_BASE}/admin/experience/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete experience");
  return data;
}

// Services
export async function fetchAdminServices() {
  const res = await fetch(`${API_BASE}/admin/services`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminService(serviceData: any) {
  const res = await fetch(`${API_BASE}/admin/services`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(serviceData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add service");
  return data;
}

export async function updateAdminService(id: string, serviceData: any) {
  const res = await fetch(`${API_BASE}/admin/services/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(serviceData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update service");
  return data;
}

export async function deleteAdminService(id: string) {
  const res = await fetch(`${API_BASE}/admin/services/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete service");
  return data;
}

// Social Links
export async function fetchAdminSocialLinks() {
  const res = await fetch(`${API_BASE}/admin/social-links`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminSocialLink(socialData: any) {
  const res = await fetch(`${API_BASE}/admin/social-links`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(socialData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add social link");
  return data;
}

export async function updateAdminSocialLink(id: string, socialData: any) {
  const res = await fetch(`${API_BASE}/admin/social-links/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(socialData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update social link");
  return data;
}

export async function deleteAdminSocialLink(id: string) {
  const res = await fetch(`${API_BASE}/admin/social-links/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete social link");
  return data;
}

// Messages
export async function fetchAdminMessages() {
  const res = await fetch(`${API_BASE}/admin/messages`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function markAdminMessageRead(id: string, isRead: boolean) {
  const res = await fetch(`${API_BASE}/admin/messages/${id}/read`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify({ isRead }),
  });
  return await res.json();
}

export async function deleteAdminMessage(id: string) {
  const res = await fetch(`${API_BASE}/admin/messages/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return await res.json();
}

// Resumes
export async function fetchAdminResumes() {
  const res = await fetch(`${API_BASE}/admin/resume`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function uploadAdminResume(resumeData: any) {
  const res = await fetch(`${API_BASE}/admin/resume`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(resumeData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to save resume");
  return data;
}

export async function setActiveResume(id: string) {
  const res = await fetch(`${API_BASE}/admin/resume/${id}/active`, {
    method: "PUT",
    headers: getAuthHeaders(),
  });
  return await res.json();
}

export async function deleteAdminResume(id: string) {
  const res = await fetch(`${API_BASE}/admin/resume/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return await res.json();
}

// GitHub Settings
export async function fetchAdminGithubSettings() {
  const res = await fetch(`${API_BASE}/admin/github-settings`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function updateAdminGithubSettings(githubData: any) {
  const res = await fetch(`${API_BASE}/admin/github-settings`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(githubData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update GitHub settings");
  return data;
}

// Tech Stack
export async function fetchAdminTechStack() {
  const res = await fetch(`${API_BASE}/admin/tech-stack`, { headers: getAuthHeaders() });
  return await res.json();
}

export async function createAdminTechStack(techData: any) {
  const res = await fetch(`${API_BASE}/admin/tech-stack`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(techData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add tech stack item");
  return data;
}

export async function updateAdminTechStack(id: string, techData: any) {
  const res = await fetch(`${API_BASE}/admin/tech-stack/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(techData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update tech stack item");
  return data;
}

export async function deleteAdminTechStack(id: string) {
  const res = await fetch(`${API_BASE}/admin/tech-stack/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete tech stack item");
  return data;
}

// Media File Upload
export async function uploadMediaFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const token = localStorage.getItem("admin_token");
  const res = await fetch(`${API_BASE}/admin/upload`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "File upload failed");
  return data;
}
