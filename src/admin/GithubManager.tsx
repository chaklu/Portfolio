import React, { useEffect, useState } from "react";
import { fetchAdminGithubSettings, updateAdminGithubSettings } from "../api/client";
import { MdSave } from "react-icons/md";

export const GithubManager: React.FC = () => {
  const [form, setForm] = useState({
    username: "chaklu",
    repoCount: 6,
    sectionTitle: "GitHub Activity",
    isActive: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminGithubSettings()
      .then((res) => {
        if (res && res.github) {
          setForm({
            username: res.github.username || "chaklu",
            repoCount: res.github.repoCount || 6,
            sectionTitle: res.github.sectionTitle || "GitHub Activity",
            isActive: res.github.isActive ?? true,
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await updateAdminGithubSettings(form);
      setMessage("GitHub Activity settings saved successfully!");
    } catch (err: any) {
      alert(err.message || "Failed to save GitHub settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading GitHub settings...</div>;

  return (
    <div className="admin-card" style={{ maxWidth: 800 }}>
      <div className="admin-card-header">
        <h3>GitHub Activity Settings</h3>
      </div>

      {message && (
        <div style={{ padding: "12px 16px", borderRadius: 8, background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", marginBottom: 20 }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div className="admin-form-group">
            <label>GitHub Username</label>
            <input
              type="text"
              className="admin-input"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="e.g. chaklu"
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Number of Repositories to Show</label>
            <input
              type="number"
              min="1"
              max="30"
              className="admin-input"
              value={form.repoCount}
              onChange={(e) => setForm({ ...form, repoCount: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="admin-form-group">
          <label>Section Title</label>
          <input
            type="text"
            className="admin-input"
            value={form.sectionTitle}
            onChange={(e) => setForm({ ...form, sectionTitle: e.target.value })}
            placeholder="e.g. GitHub Activity"
          />
        </div>

        <div className="admin-form-group" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            id="githubActiveCheck"
            checked={form.isActive}
            onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
          />
          <label htmlFor="githubActiveCheck" style={{ margin: 0, cursor: "pointer" }}>Show GitHub Activity section on the site</label>
        </div>

        <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
          <MdSave size={18} />
          <span>{saving ? "Saving Changes..." : "Save GitHub Settings"}</span>
        </button>
      </form>
    </div>
  );
};
