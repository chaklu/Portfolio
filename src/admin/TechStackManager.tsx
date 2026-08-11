import React, { useEffect, useState } from "react";
import {
  fetchAdminTechStack,
  createAdminTechStack,
  updateAdminTechStack,
  deleteAdminTechStack,
  uploadMediaFile,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose, MdUpload } from "react-icons/md";

export const TechStackManager: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    name: "",
    imageUrl: "",
    displayOrder: 0,
    isActive: true,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadItems = () => {
    fetchAdminTechStack()
      .then((res) => setItems(res.techStack || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    setForm({
      name: item.name || "",
      imageUrl: item.imageUrl || "",
      displayOrder: item.displayOrder || 0,
      isActive: item.isActive ?? true,
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const res = await uploadMediaFile(e.target.files[0]);
        setForm({ ...form, imageUrl: res.fileUrl });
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
        await updateAdminTechStack(editingId, form);
      } else {
        await createAdminTechStack(form);
      }
      setModalOpen(false);
      loadItems();
    } catch (err: any) {
      alert(err.message || "Failed to save tech stack item");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Delete "${name}" from tech stack?`)) {
      try {
        await deleteAdminTechStack(id);
        loadItems();
      } catch (err: any) {
        alert(err.message || "Failed to delete tech stack item");
      }
    }
  };

  if (loading) return <div>Loading tech stack...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Tech Stack CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Manage the floating 3D tech stack logos shown on the site</p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add Tech</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Preview</th>
                <th>Name</th>
                <th>Image URL</th>
                <th>Status</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      style={{ width: 44, height: 44, borderRadius: 10, objectFit: "cover", background: "rgba(255,255,255,0.06)" }}
                    />
                  </td>
                  <td><strong>{item.name}</strong></td>
                  <td style={{ maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.imageUrl}</td>
                  <td>
                    <span className={`tag-badge ${item.isActive ? "tag-active" : "tag-inactive"}`}>
                      {item.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td>{item.displayOrder}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleOpenEdit(item)} className="admin-btn admin-btn-outline" title="Edit">
                        <MdEdit />
                      </button>
                      <button onClick={() => handleDelete(item.id, item.name)} className="admin-btn admin-btn-danger" title="Delete">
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
              <h2 style={{ margin: 0, fontSize: 20 }}>{editingId ? "Edit Tech Stack Item" : "Add Tech Stack Item"}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-group">
                <label>Technology Name</label>
                <input
                  type="text"
                  className="admin-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. React, Next.js, MongoDB"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Logo Image URL / Upload</label>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    placeholder="https://... or /images/tech.png"
                    required
                  />
                  <label className="admin-btn admin-btn-outline" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                    <MdUpload size={16} />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                  </label>
                </div>
              </div>

              {form.imageUrl && (
                <div style={{ marginBottom: 16 }}>
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    style={{ width: 64, height: 64, borderRadius: 12, objectFit: "cover", background: "rgba(255,255,255,0.06)" }}
                  />
                </div>
              )}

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
                    id="techActiveCheck"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <label htmlFor="techActiveCheck" style={{ margin: 0, cursor: "pointer" }}>Is Active</label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Tech" : "Add Tech"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
