import React, { useEffect, useState } from "react";
import {
  fetchAdminProjects,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
  uploadMediaFile,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose } from "react-icons/md";

export const ProjectsManager: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    title: "",
    slug: "",
    category: "Full Stack Project",
    description: "",
    image: "",
    link: "",
    githubUrl: "",
    role: "Full Stack Engineer",
    overview: "",
    problem: "",
    solution: "",
    impact: "",
    tools: "React, TypeScript, Node.js",
    featured: false,
    status: "PUBLISHED",
    displayOrder: 0,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadProjects = () => {
    fetchAdminProjects()
      .then((res) => setProjects(res.projects || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (p: any) => {
    setEditingId(p.id);
    setForm({
      title: p.title || "",
      slug: p.slug || "",
      category: p.category || "Full Stack Project",
      description: p.description || "",
      image: p.image || "",
      link: p.link || "",
      githubUrl: p.githubUrl || "",
      role: p.role || "Full Stack Engineer",
      overview: p.overview || "",
      problem: p.problem || "",
      solution: p.solution || "",
      impact: p.impact || "",
      tools: p.tools || "",
      featured: p.featured ?? false,
      status: p.status || "PUBLISHED",
      displayOrder: p.displayOrder || 0,
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const res = await uploadMediaFile(e.target.files[0]);
        setForm({ ...form, image: res.fileUrl });
      } catch (err: any) {
        alert(err.message || "Failed to upload image");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await updateAdminProject(editingId, form);
      } else {
        await createAdminProject(form);
      }
      setModalOpen(false);
      loadProjects();
    } catch (err: any) {
      alert(err.message || "Failed to save project");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await deleteAdminProject(id);
        loadProjects();
      } catch (err: any) {
        alert(err.message || "Failed to delete project");
      }
    }
  };

  if (loading) return <div>Loading projects...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Projects CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Manage your portfolio projects and showcase items</p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add New Project</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Category</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <img
                        src={p.image}
                        alt={p.title}
                        style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover", background: "#1e293b" }}
                        onError={(e: any) => {
                          e.target.src = "https://placehold.co/100x100?text=Project";
                        }}
                      />
                      <div>
                        <strong>{p.title}</strong>
                        <div style={{ fontSize: 12, opacity: 0.6 }}>{p.link}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td>
                    <span className={`tag-badge ${p.status === "PUBLISHED" ? "tag-published" : "tag-draft"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>{p.featured ? "⭐ Featured" : "No"}</td>
                  <td>{p.displayOrder}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleOpenEdit(p)} className="admin-btn admin-btn-outline" title="Edit">
                        <MdEdit />
                      </button>
                      <button onClick={() => handleDelete(p.id, p.title)} className="admin-btn admin-btn-danger" title="Delete">
                        <MdDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>{editingId ? "Edit Project" : "Create New Project"}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Project Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Project Thumbnail / Cover Image URL</label>
                <div style={{ display: "flex", gap: 12 }}>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    required
                  />
                  <label className="admin-btn admin-btn-outline" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                    Upload File
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                  </label>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Live URL / Link</label>
                  <input
                    type="url"
                    className="admin-input"
                    value={form.link}
                    onChange={(e) => setForm({ ...form, link: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>GitHub Repo URL (Optional)</label>
                  <input
                    type="url"
                    className="admin-input"
                    value={form.githubUrl}
                    onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Short Description</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Problem Statement</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={form.problem}
                  onChange={(e) => setForm({ ...form, problem: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Solution & Architecture</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={form.solution}
                  onChange={(e) => setForm({ ...form, solution: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Impact & Results</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={form.impact}
                  onChange={(e) => setForm({ ...form, impact: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Technologies / Tools (Comma separated)</label>
                <input
                  type="text"
                  className="admin-input"
                  value={form.tools}
                  onChange={(e) => setForm({ ...form, tools: e.target.value })}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Status</label>
                  <select
                    className="admin-select"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="DRAFT">DRAFT</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Display Order</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={form.displayOrder}
                    onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                  />
                </div>

                <div className="admin-form-group" style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 24 }}>
                  <input
                    type="checkbox"
                    id="featuredCheck"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  <label htmlFor="featuredCheck" style={{ margin: 0, cursor: "pointer" }}>Feature on Hero</label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Project" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
