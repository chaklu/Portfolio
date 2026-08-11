import React, { useEffect, useState } from "react";
import {
  fetchAdminSkills,
  createAdminSkill,
  updateAdminSkill,
  deleteAdminSkill,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose } from "react-icons/md";

export const SkillsManager: React.FC = () => {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    name: "",
    category: "Frontend",
    proficiency: 85,
    icon: "",
    displayOrder: 0,
    isActive: true,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadSkills = () => {
    fetchAdminSkills()
      .then((res) => setSkills(res.skills || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (s: any) => {
    setEditingId(s.id);
    setForm({
      name: s.name || "",
      category: s.category || "Frontend",
      proficiency: s.proficiency || 85,
      icon: s.icon || "",
      displayOrder: s.displayOrder || 0,
      isActive: s.isActive ?? true,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await updateAdminSkill(editingId, form);
      } else {
        await createAdminSkill(form);
      }
      setModalOpen(false);
      loadSkills();
    } catch (err: any) {
      alert(err.message || "Failed to save skill");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Delete skill "${name}"?`)) {
      try {
        await deleteAdminSkill(id);
        loadSkills();
      } catch (err: any) {
        alert(err.message || "Failed to delete skill");
      }
    }
  };

  if (loading) return <div>Loading skills...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Skills CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Manage skills displayed in the Tech Stack section</p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add Skill</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Skill Name</th>
                <th>Category</th>
                <th>Proficiency</th>
                <th>Status</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.category}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ flex: 1, height: 6, borderRadius: 10, background: "rgba(255,255,255,0.1)", overflow: "hidden", maxWidth: 100 }}>
                        <div style={{ width: `${s.proficiency}%`, height: "100%", background: "var(--accentColor, #5eead4)" }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{s.proficiency}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`tag-badge ${s.isActive ? "tag-active" : "tag-inactive"}`}>
                      {s.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td>{s.displayOrder}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleOpenEdit(s)} className="admin-btn admin-btn-outline" title="Edit">
                        <MdEdit />
                      </button>
                      <button onClick={() => handleDelete(s.id, s.name)} className="admin-btn admin-btn-danger" title="Delete">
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
              <h2 style={{ margin: 0, fontSize: 20 }}>{editingId ? "Edit Skill" : "Add New Skill"}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Skill Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Category</label>
                  <select
                    className="admin-select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend & Data">Backend & Data</option>
                    <option value="AI & Automation">AI & Automation</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Proficiency ({form.proficiency}%)</label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  style={{ width: "100%", accentColor: "var(--accentColor, #5eead4)" }}
                  value={form.proficiency}
                  onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
                />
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
                    id="skillActiveCheck"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <label htmlFor="skillActiveCheck" style={{ margin: 0, cursor: "pointer" }}>Is Active</label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Skill" : "Add Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
