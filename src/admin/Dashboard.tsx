import React, { useEffect, useState } from "react";
import { fetchAdminStats } from "../api/client";
import { MdFolderSpecial, MdPsychology, MdWorkHistory, MdDesignServices, MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminStats()
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading dashboard statistics...</div>;

  const stats = data?.stats || {};
  const recentProjects = data?.recentProjects || [];
  const recentMessages = data?.recentMessages || [];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>CMS Overview</h1>
        <p style={{ opacity: 0.7, margin: "4px 0 0" }}>
          Welcome back! Manage your dynamic portfolio content and client inquiries.
        </p>
      </div>

      <div className="admin-metrics">
        <div className="metric-card">
          <div className="metric-icon"><MdFolderSpecial /></div>
          <div className="metric-data">
            <h4>{stats.totalProjects ?? 0}</h4>
            <p>Total Projects</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon"><MdPsychology /></div>
          <div className="metric-data">
            <h4>{stats.totalSkills ?? 0}</h4>
            <p>Active Skills</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon"><MdWorkHistory /></div>
          <div className="metric-data">
            <h4>{stats.totalExperience ?? 0}</h4>
            <p>Career Experience</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon"><MdDesignServices /></div>
          <div className="metric-data">
            <h4>{stats.totalServices ?? 0}</h4>
            <p>Services Offered</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ color: "#f59e0b", background: "rgba(245, 158, 11, 0.15)" }}>
            <MdEmail />
          </div>
          <div className="metric-data">
            <h4>{stats.unreadMessages ?? 0}</h4>
            <p>Unread Messages</p>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Recent Projects</h3>
            <Link to="/admin/projects" className="admin-btn admin-btn-outline">Manage All</Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((p: any) => (
                  <tr key={p.id}>
                    <td><strong>{p.title}</strong></td>
                    <td>
                      <span className={`tag-badge ${p.status === "PUBLISHED" ? "tag-published" : "tag-draft"}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Recent Messages Inbox</h3>
            <Link to="/admin/messages" className="admin-btn admin-btn-outline">View Inbox</Link>
          </div>
          {recentMessages.length === 0 ? (
            <p style={{ opacity: 0.6, fontSize: 14 }}>No contact messages yet.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {recentMessages.map((m: any) => (
                <div key={m.id} style={{ padding: 12, borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <strong>{m.name}</strong>
                    <span style={{ fontSize: 12, opacity: 0.6 }}>{new Date(m.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, opacity: 0.8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {m.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
