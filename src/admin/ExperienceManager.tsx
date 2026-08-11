import React, { useEffect, useState } from "react";
import {
  fetchAdminExperience,
  createAdminExperience,
  updateAdminExperience,
  deleteAdminExperience,
  uploadMediaFile,
} from "../api/client";
import { MdAdd, MdEdit, MdDelete, MdClose } from "react-icons/md";

export const ExperienceManager: React.FC = () => {
  const [experience, setExperience] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const defaultForm = {
    company: "",
    position: "",
    description: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    companyLogo: "",
    displayOrder: 0,
  };

  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const loadExp = () => {
    fetchAdminExperience()
      .then((res) => setExperience(res.experience || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadExp();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (e: any) => {
    setEditingId(e.id);
    setForm({
      company: e.company || "",
      position: e.position || "",
      description: e.description || "",
      startDate: e.startDate || "",
      endDate: e.endDate || "",
      isCurrent: e.isCurrent ?? false,
      companyLogo: e.companyLogo || "",
      displayOrder: e.displayOrder || 0,
    });
    setModalOpen(true);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const res = await uploadMediaFile(e.target.files[0]);
        setForm({ ...form, companyLogo: res.fileUrl });
      } catch (err: any) {
        alert(err.message || "Failed to upload logo");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await updateAdminExperience(editingId, form);
      } else {
        await createAdminExperience(form);
      }
      setModalOpen(false);
      loadExp();
    } catch (err: any) {
      alert(err.message || "Failed to save experience entry");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, comp: string) => {
    if (window.confirm(`Delete experience record for "${comp}"?`)) {
      try {
        await deleteAdminExperience(id);
        loadExp();
      } catch (err: any) {
        alert(err.message || "Failed to delete experience");
      }
    }
  };

  if (loading) return <div>Loading career experience...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Career & Experience CMS</h1>
          <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Manage employment history displayed in the Career timeline</p>
        </div>
        <button onClick={handleOpenAdd} className="admin-btn admin-btn-primary">
          <MdAdd size={20} />
          <span>Add Experience</span>
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Dates</th>
                <th>Current</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {experience.map((e) => (
                <tr key={e.id}>
                  <td><strong>{e.company}</strong></td>
                  <td>{e.position}</td>
                  <td>{e.startDate} - {e.isCurrent ? "Present" : e.endDate || "N/A"}</td>
                  <td>{e.isCurrent ? "💼 Current Role" : "Past"}</td>
                  <td>{e.displayOrder}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleOpenEdit(e)} className="admin-btn admin-btn-outline" title="Edit">
                        <MdEdit />
                      </button>
                      <button onClick={() => handleDelete(e.id, e.company)} className="admin-btn admin-btn-danger" title="Delete">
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
              <h2 style={{ margin: 0, fontSize: 20 }}>{editingId ? "Edit Experience" : "Add Experience Entry"}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Position / Role Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div className="admin-form-group">
                  <label>Start Date (e.g. 2023)</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>End Date (e.g. 2024)</label>
                  <input
                    type="text"
                    className="admin-input"
                    disabled={form.isCurrent}
                    value={form.isCurrent ? "Present" : form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Company Logo URL / File</label>
                <div style={{ display: "flex", gap: 12 }}>
                  <input
                    type="text"
                    className="admin-input"
                    value={form.companyLogo}
                    onChange={(e) => setForm({ ...form, companyLogo: e.target.value })}
                  />
                  <label className="admin-btn admin-btn-outline" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                    Upload Logo
                    <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: "none" }} />
                  </label>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Job Responsibilities & Impact Description</label>
                <textarea
                  className="admin-textarea"
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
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
                    id="currentCheck"
                    checked={form.isCurrent}
                    onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })}
                  />
                  <label htmlFor="currentCheck" style={{ margin: 0, cursor: "pointer" }}>Is Current Position</label>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                <button type="button" onClick={() => setModalOpen(false)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
                  {saving ? "Saving..." : editingId ? "Update Experience" : "Add Experience"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
