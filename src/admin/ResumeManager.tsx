import React, { useEffect, useState } from "react";
import {
  fetchAdminResumes,
  uploadAdminResume,
  setActiveResume,
  deleteAdminResume,
  uploadMediaFile,
} from "../api/client";
import { MdFileUpload, MdCheckCircle, MdDelete, MdLaunch } from "react-icons/md";

export const ResumeManager: React.FC = () => {
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState("Chaudhary Hassan Abbas - CV");

  const loadResumes = () => {
    fetchAdminResumes()
      .then((res) => setResumes(res.resumes || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);

      try {
        const uploadRes = await uploadMediaFile(file);
        await uploadAdminResume({
          title,
          fileUrl: uploadRes.fileUrl,
          isActive: true,
        });
        loadResumes();
        alert("New Resume uploaded and set as active!");
      } catch (err: any) {
        alert(err.message || "Failed to upload resume file");
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSetActive = async (id: string) => {
    try {
      await setActiveResume(id);
      loadResumes();
    } catch (err: any) {
      alert(err.message || "Failed to set active resume");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this resume version?")) {
      try {
        await deleteAdminResume(id);
        loadResumes();
      } catch (err: any) {
        alert(err.message || "Failed to delete resume");
      }
    }
  };

  if (loading) return <div>Loading resumes...</div>;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Resume & CV Management</h1>
        <p style={{ opacity: 0.7, margin: "4px 0 0" }}>
          Upload PDF resumes. The active resume will be dynamically downloaded when visitors click "Resume ↗".
        </p>
      </div>

      <div className="admin-card" style={{ marginBottom: 32 }}>
        <h3 style={{ marginTop: 0 }}>Upload New Resume Version (PDF)</h3>
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <input
            type="text"
            className="admin-input"
            style={{ maxWidth: 360 }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Resume Document Title"
          />
          <label className="admin-btn admin-btn-primary" style={{ cursor: "pointer" }}>
            <MdFileUpload size={20} />
            <span>{uploading ? "Uploading PDF..." : "Select PDF File"}</span>
            <input
              type="file"
              accept="application/pdf"
              disabled={uploading}
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />
          </label>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>Resume Versions History</h3>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Document Title</th>
                <th>File URL</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {resumes.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.title}</strong></td>
                  <td>
                    <a href={r.fileUrl} target="_blank" rel="noreferrer" style={{ color: "var(--accentColor, #5eead4)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                      {r.fileUrl}
                      <MdLaunch size={14} />
                    </a>
                  </td>
                  <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span className={`tag-badge ${r.isActive ? "tag-active" : "tag-inactive"}`}>
                      {r.isActive ? "Active (Live CV)" : "Archived"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      {!r.isActive && (
                        <button onClick={() => handleSetActive(r.id)} className="admin-btn admin-btn-outline" title="Set Active">
                          <MdCheckCircle color="#22c55e" />
                          <span>Make Active</span>
                        </button>
                      )}
                      <button onClick={() => handleDelete(r.id)} className="admin-btn admin-btn-danger" title="Delete">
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
    </div>
  );
};
