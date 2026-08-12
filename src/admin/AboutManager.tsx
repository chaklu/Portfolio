import React, { useEffect, useState } from "react";
import { fetchAdminAbout, updateAdminAbout, uploadMediaFile } from "../api/client";

export const AboutManager: React.FC = () => {
  const [formData, setFormData] = useState<any>({
    name: "",
    professionalTitle: "",
    shortBio: "",
    longBio: "",
    secondParagraph: "",
    eyebrow: "About Me",
    sectionTitle: "Building digital experiences that actually work.",
    profileImage: "",
    location: "",
    email: "",
    phone: "",
    availability: "",
    heroStats: {
      projects: "4+",
      skills: "8+",
      experience: "3+ yrs",
    },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminAbout()
      .then((res) => {
        if (res && res.about) {
          const a = res.about;
          setFormData({
            name: a.name || "",
            professionalTitle: a.professionalTitle || "",
            shortBio: a.shortBio || "",
            longBio: a.longBio || "",
            secondParagraph: a.secondParagraph || "",
            eyebrow: a.eyebrow || "About Me",
            sectionTitle: a.sectionTitle || "Building digital experiences that actually work.",
            profileImage: a.profileImage || "",
            location: a.location || "",
            email: a.email || "",
            phone: a.phone || "",
            availability: a.availability || "",
            heroStats: {
              projects: a.heroStats?.projects || "4+",
              skills: a.heroStats?.skills || "8+",
              experience: a.heroStats?.experience || "3+ yrs",
            },
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const res = await uploadMediaFile(e.target.files[0]);
        setFormData({ ...formData, profileImage: res.fileUrl });
        setMessage("Profile photo uploaded!");
      } catch (err: any) {
        alert(err.message || "Failed to upload image");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      await updateAdminAbout(formData);
      setMessage("About information updated successfully!");
    } catch (err: any) {
      alert(err.message || "Failed to update about section");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading about content...</div>;

  return (
    <div className="admin-card" style={{ maxWidth: 800 }}>
      <div className="admin-card-header">
        <h3>Edit About Me Information</h3>
      </div>

      {message && (
        <div style={{ padding: "12px 16px", borderRadius: 8, background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", marginBottom: 20 }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div className="admin-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              className="admin-input"
              value={formData.name || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Professional Title</label>
            <input
              type="text"
              name="professionalTitle"
              className="admin-input"
              value={formData.professionalTitle || ""}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="admin-form-group">
          <label>Profile Image URL / Upload</label>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <input
              type="text"
              name="profileImage"
              className="admin-input"
              value={formData.profileImage || ""}
              onChange={handleChange}
            />
            <label className="admin-btn admin-btn-outline" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
              Upload Image
              <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
            </label>
          </div>
        </div>

        <div className="admin-form-group">
          <label>Section Eyebrow (small label above heading)</label>
          <input
            type="text"
            name="eyebrow"
            className="admin-input"
            value={formData.eyebrow || ""}
            onChange={handleChange}
          />
        </div>

        <div className="admin-form-group">
          <label>Section Heading (big title)</label>
          <input
            type="text"
            name="sectionTitle"
            className="admin-input"
            value={formData.sectionTitle || ""}
            onChange={handleChange}
          />
        </div>

        <div className="admin-form-group">
          <label>Short Hero Bio</label>
          <textarea
            name="shortBio"
            className="admin-textarea"
            rows={3}
            value={formData.shortBio || ""}
            onChange={handleChange}
          />
        </div>

        <div className="admin-form-group">
          <label>Detailed About Me Bio</label>
          <textarea
            name="longBio"
            className="admin-textarea"
            rows={5}
            value={formData.longBio || ""}
            onChange={handleChange}
          />
        </div>

        <div className="admin-form-group">
          <label>Second Paragraph (shown after the main bio)</label>
          <textarea
            name="secondParagraph"
            className="admin-textarea"
            rows={3}
            value={formData.secondParagraph || ""}
            onChange={handleChange}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          <div className="admin-form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              className="admin-input"
              value={formData.location || ""}
              onChange={handleChange}
            />
          </div>

          <div className="admin-form-group">
            <label>Contact Email</label>
            <input
              type="email"
              name="email"
              className="admin-input"
              value={formData.email || ""}
              onChange={handleChange}
            />
          </div>

          <div className="admin-form-group">
            <label>Contact Phone</label>
            <input
              type="text"
              name="phone"
              className="admin-input"
              value={formData.phone || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="admin-form-group">
          <label>Availability Status</label>
          <input
            type="text"
            name="availability"
            className="admin-input"
            value={formData.availability || ""}
            onChange={handleChange}
          />
        </div>

        <div className="admin-form-group">
          <label>Hero Statistics (shown under profile photo)</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <div className="admin-form-group">
              <label>Projects Count</label>
              <input
                type="text"
                className="admin-input"
                value={formData.heroStats?.projects || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    heroStats: { ...formData.heroStats, projects: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-form-group">
              <label>Skills Count</label>
              <input
                type="text"
                className="admin-input"
                value={formData.heroStats?.skills || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    heroStats: { ...formData.heroStats, skills: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-form-group">
              <label>Experience</label>
              <input
                type="text"
                className="admin-input"
                value={formData.heroStats?.experience || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    heroStats: { ...formData.heroStats, experience: e.target.value },
                  })
                }
              />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
          {saving ? "Saving Changes..." : "Save About Information"}
        </button>
      </form>
    </div>
  );
};
