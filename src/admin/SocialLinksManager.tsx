import React, { useEffect, useState } from "react";
import {
  fetchAdminSocialLinks,
  createAdminSocialLink,
  updateAdminSocialLink,
  deleteAdminSocialLink,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose, MdLaunch } from "react-icons/md";

export const SocialLinksManager: React.FC = () => {
  const [socials, setSocials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    platform: "GitHub",
    url: "",
    displayOrder: 0,
    isActive: true,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadSocials = () => {
    fetchAdminSocialLinks()
      .then((res) => setSocials(res.socialLinks || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSocials();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (s: any) => {
    setEditingId(s.id);
    setForm({
      platform: s.platform || "GitHub",
      url: s.url || "",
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
        await updateAdminSocialLink(editingId, form);
      } else {
        await createAdminSocialLink(form);
      }
      setModalOpen(false);
      loadSocials();
    } catch (err: any) {
      alert(err.message || "Failed to save social link");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, platform: string) => {
    if (window.confirm(`Delete social link for "${platform}"?`)) {
      try {
        await deleteAdminSocialLink(id);
        loadSocials();
      } catch (err: any) {
        alert(err.message || "Failed to delete social link");
      }
    }
  };

  if (loading) return <div>Loading social links...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Social Links CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Manage social media links across top navbar and footer</p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add Social Link</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>URL Target</th>
                <th>Status</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {socials.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.platform}</strong></td>
                  <td>
                    <a href={s.url} target="_blank" rel="noreferrer" style={{ color: "var(--accentColor, #5eead4)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                      {s.url}
                      <MdLaunch size={14} />
                    </a>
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
                      <button onClick={() => handleDelete(s.id, s.platform)} className="admin-btn admin-btn-danger" title="Delete">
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
              <h2 style={{ margin: 0, fontSize: 20 }}>{editingId ? "Edit Social Link" : "Add Social Link"}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-group">
                <label>Platform Name</label>
                <input
                  type="text"
                  className="admin-input"
                  value={form.platform}
                  onChange={(e) => setForm({ ...form, platform: e.target.value })}
                  placeholder="e.g. GitHub, LinkedIn, Email, Twitter"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Destination URL</label>
                <input
                  type="url"
                  className="admin-input"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  placeholder="https://..."
                  required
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
                    id="socialActiveCheck"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <label htmlFor="socialActiveCheck" style={{ margin: 0, cursor: "pointer" }}>Is Active</label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Social Link" : "Add Social Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
