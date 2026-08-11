import React, { useEffect, useState } from "react";
import {
  fetchAdminServices,
  createAdminService,
  updateAdminService,
  deleteAdminService,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose } from "react-icons/md";

export const ServicesManager: React.FC = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    title: "",
    subtitle: "",
    description: "",
    skills: "",
    displayOrder: 0,
    isActive: true,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadServices = () => {
    fetchAdminServices()
      .then((res) => setServices(res.services || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (s: any) => {
    setEditingId(s.id);
    setForm({
      title: s.title || "",
      subtitle: s.subtitle || "",
      description: s.description || "",
      skills: s.skills || "",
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
        await updateAdminService(editingId, form);
      } else {
        await createAdminService(form);
      }
      setModalOpen(false);
      loadServices();
    } catch (err: any) {
      alert(err.message || "Failed to save service");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Delete service "${title}"?`)) {
      try {
        await deleteAdminService(id);
        loadServices();
      } catch (err: any) {
        alert(err.message || "Failed to delete service");
      }
    }
  };

  if (loading) return <div>Loading services...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Services ("What I Do") CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Manage service cards displayed in the What I Do section</p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add Service</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Subtitle</th>
                <th>Status</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.title}</strong></td>
                  <td>{s.subtitle}</td>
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
                      <button onClick={() => handleDelete(s.id, s.title)} className="admin-btn admin-btn-danger" title="Delete">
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
              <h2 style={{ margin: 0, fontSize: 20 }}>{editingId ? "Edit Service" : "Add Service"}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Service Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subtitle / Headline</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Service Description</label>
                <textarea
                  className="admin-textarea"
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Key Skills / Tool Tags (Comma separated)</label>
                <input
                  type="text"
                  className="admin-input"
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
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
                    id="serviceActiveCheck"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <label htmlFor="serviceActiveCheck" style={{ margin: 0, cursor: "pointer" }}>Is Active</label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Service" : "Add Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
