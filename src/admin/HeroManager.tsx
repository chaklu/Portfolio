import React, { useEffect, useState } from "react";
import {
  fetchAdminHeroes,
  createAdminHero,
  updateAdminHero,
  deleteAdminHero,
  uploadMediaFile,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose, MdImage } from "react-icons/md";

export const HeroManager: React.FC = () => {
  const [heroes, setHeroes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    name: "",
    professionalTitle: "",
    description: "",
    availability: "Available for AI & Full-Stack Projects",
    location: "Pakistan",
    profileImage: "",
    heroStats: {
      projects: "4+",
      skills: "8+",
      experience: "3+ yrs",
    },
    isActive: true,
    displayOrder: 1,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadHeroes = () => {
    fetchAdminHeroes()
      .then((res) => setHeroes(res.heroes || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadHeroes();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (h: any) => {
    setEditingId(h.id);
    setForm({
      name: h.name || "",
      professionalTitle: h.professionalTitle || "",
      description: h.description || "",
      availability: h.availability || "Available for AI & Full-Stack Projects",
      location: h.location || "Pakistan",
      profileImage: h.profileImage || "",
      heroStats: {
        projects: h.heroStats?.projects || "4+",
        skills: h.heroStats?.skills || "8+",
        experience: h.heroStats?.experience || "3+ yrs",
      },
      isActive: h.isActive ?? true,
      displayOrder: h.displayOrder || 1,
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const res = await uploadMediaFile(e.target.files[0]);
        setForm({ ...form, profileImage: res.fileUrl });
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
        await updateAdminHero(editingId, form);
      } else {
        await createAdminHero(form);
      }
      setModalOpen(false);
      loadHeroes();
    } catch (err: any) {
      alert(err.message || "Failed to save hero section");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Delete hero section "${name}"?`)) {
      try {
        await deleteAdminHero(id);
        loadHeroes();
      } catch (err: any) {
        alert(err.message || "Failed to delete hero section");
      }
    }
  };

  const handleSetActive = async (h: any) => {
    try {
      await updateAdminHero(h.id, h);
      loadHeroes();
    } catch (err: any) {
      alert(err.message || "Failed to activate hero section");
    }
  };

  if (loading) return <div>Loading hero sections...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Hero Section CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>
            Manage the hero banner shown at the top of the landing page. The active hero displays live on the site.
          </p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add Hero Section</span>
        </button>
      </div>

      <div className="admin-card">
        {heroes.length === 0 ? (
          <p style={{ opacity: 0.6, fontSize: 14 }}>No hero sections yet. Add one to start.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Name / Title</th>
                  <th>Status</th>
                  <th>Order</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {heroes.map((h) => (
                  <tr key={h.id}>
                    <td>
                      <img
                        src={h.profileImage || "/images/profile.png"}
                        alt={h.name}
                        style={{ width: 48, height: 48, borderRadius: 50, objectFit: "cover", background: "#1e293b" }}
                        onError={(e: any) => {
                          e.target.src = "/images/profile.png";
                        }}
                      />
                    </td>
                    <td>
                      <strong>{h.name}</strong>
                      <div style={{ fontSize: 12, opacity: 0.6 }}>{h.professionalTitle}</div>
                    </td>
                    <td>
                      <span className={`tag-badge ${h.isActive ? "tag-active" : "tag-inactive"}`}>
                        {h.isActive ? "Active (Live)" : "Inactive"}
                      </span>
                    </td>
                    <td>{h.displayOrder}</td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        {!h.isActive && (
                          <button onClick={() => handleSetActive(h)} className="admin-btn admin-btn-outline" title="Activate">
                            Activate
                          </button>
                        )}
                        <button onClick={() => handleOpenEdit(h)} className="admin-btn admin-btn-outline" title="Edit">
                          <MdEdit />
                        </button>
                        <button onClick={() => handleDelete(h.id, h.name)} className="admin-btn admin-btn-danger" title="Delete">
                          <MdDelete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>
                {editingId ? "Edit Hero Section" : "Add Hero Section"}
              </h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Chaudhary Hassan Abbas"
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Professional Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.professionalTitle}
                    onChange={(e) => setForm({ ...form, professionalTitle: e.target.value })}
                    placeholder="e.g. Full Stack Engineer & AI Developer"
                    required
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Hero Description / Headline</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Profile Image URL / Upload</label>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.profileImage}
                    onChange={(e) => setForm({ ...form, profileImage: e.target.value })}
                    placeholder="/images/profile.png or https://res.cloudinary.com/..."
                  />
                  <label className="admin-btn admin-btn-outline" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                    <MdImage size={16} />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                  </label>
                </div>
              </div>

              {form.profileImage && (
                <div style={{ marginBottom: 16 }}>
                  <img
                    src={form.profileImage}
                    alt="Preview"
                    style={{ width: 72, height: 72, borderRadius: 50, objectFit: "cover", background: "rgba(255,255,255,0.06)" }}
                    onError={(e: any) => {
                      e.target.style.visibility = "hidden";
                    }}
                  />
                </div>
              )}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Availability Status</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.availability}
                    onChange={(e) => setForm({ ...form, availability: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Hero Statistics (shown under profile photo)</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                  <div className="admin-form-group">
                    <label>Projects Count</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={form.heroStats.projects}
                      onChange={(e) =>
                        setForm({ ...form, heroStats: { ...form.heroStats, projects: e.target.value } })
                      }
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Skills Count</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={form.heroStats.skills}
                      onChange={(e) =>
                        setForm({ ...form, heroStats: { ...form.heroStats, skills: e.target.value } })
                      }
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Experience</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={form.heroStats.experience}
                      onChange={(e) =>
                        setForm({ ...form, heroStats: { ...form.heroStats, experience: e.target.value } })
                      }
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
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
                    id="heroActiveCheck"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <label htmlFor="heroActiveCheck" style={{ margin: 0, cursor: "pointer" }}>
                    Show as active hero on site
                  </label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Hero Section" : "Add Hero Section"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};