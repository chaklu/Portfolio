import React, { useEffect, useState } from "react";
import { fetchAdminGithubSettings, updateAdminGithubSettings } from "../api/client";
import { MdSave, MdRefresh, MdCode, MdLink } from "react-icons/md";
import { FaStar, FaCodeBranch } from "react-icons/fa6";

type GithubRepo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
};

export const GithubManager: React.FC = () => {
  const [username, setUsername] = useState("chaklu");
  const [sectionTitle, setSectionTitle] = useState("GitHub Activity");
  const [isActive, setIsActive] = useState(true);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [reposLoading, setReposLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const loadSettings = (reloadRepos = false) => {
    fetchAdminGithubSettings()
      .then((res) => {
        if (res?.github) {
          const g = res.github;
          setUsername(g.username || "chaklu");
          setSectionTitle(g.sectionTitle || "GitHub Activity");
          setIsActive(g.isActive ?? true);
          const sel = Array.isArray(g.selectedRepos) ? g.selectedRepos : [];
          setSelected(new Set(sel));
        }
        if (res?.repos && res.repos.length > 0) {
          setRepos(res.repos);
          setReposLoading(false);
        } else {
          refreshRepos(res?.github?.username);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const refreshRepos = (uname?: string) => {
    setReposLoading(true);
    const target = uname || username;
    fetch(`https://api.github.com/users/${encodeURIComponent(target)}/repos?per_page=100&sort=updated&type=all`)
      .then((r) => (r.ok ? r.json() : []))
      .then((list: any[]) => {
        setRepos(
          list
            .filter((x) => !x.private)
            .map((x) => ({
              name: x.name,
              full_name: x.full_name,
              html_url: x.html_url,
              description: x.description,
              language: x.language,
              stargazers_count: x.stargazers_count ?? 0,
              forks_count: x.forks_count ?? 0,
              updated_at: x.updated_at,
              pushed_at: x.pushed_at,
            }))
        );
      })
      .catch(console.error)
      .finally(() => setReposLoading(false));
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const toggleRepo = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };

  const totalEnabled = selected.size;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await updateAdminGithubSettings({
        username,
        sectionTitle,
        isActive,
        selectedRepos: Array.from(selected),
      });
      setMessage("GitHub settings saved — the landing page will refresh with your selected repos.");
    } catch (err: any) {
      alert(err.message || "Failed to save GitHub settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading GitHub settings...</div>;

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>GitHub Activity Manager</h1>
        <p style={{ opacity: 0.7, margin: "4px 0 0" }}>
          Choose exactly which repositories appear on the landing page. Toggle each repo on or off, then save.
        </p>
      </div>

      {message && (
        <div style={{ padding: "12px 16px", borderRadius: 8, background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", marginBottom: 20 }}>
          {message}
        </div>
      )}

      <div className="admin-card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0 }}>Section Settings</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div className="admin-form-group">
            <label>GitHub Username</label>
            <input
              type="text"
              className="admin-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. chaklu"
              required
            />
          </div>
          <div className="admin-form-group">
            <label>Section Title</label>
            <input
              type="text"
              className="admin-input"
              value={sectionTitle}
              onChange={(e) => setSectionTitle(e.target.value)}
              placeholder="e.g. GitHub Activity"
            />
          </div>
        </div>
        <div className="admin-form-group" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            id="githubActiveCheck"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          <label htmlFor="githubActiveCheck" style={{ margin: 0, cursor: "pointer" }}>
            Show GitHub Activity section on the site
          </label>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>Repositories ({repos.length} found • {totalEnabled} shown)</h3>
          <button
            type="button"
            className="admin-btn admin-btn-outline"
            onClick={() => refreshRepos(username)}
            disabled={reposLoading}
          >
            <MdRefresh size={16} />
            <span>{reposLoading ? "Fetching..." : "Refresh List"}</span>
          </button>
        </div>

        {reposLoading ? (
          <p style={{ opacity: 0.6 }}>Loading repositories from GitHub...</p>
        ) : repos.length === 0 ? (
          <p style={{ opacity: 0.6 }}>
            No repositories found for this username. Check the username and try refreshing.
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: 40 }}>Show</th>
                  <th>Repository</th>
                  <th>Language</th>
                  <th>Stars</th>
                  <th>Forks</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {repos.map((repo) => {
                  const enabled = selected.has(repo.name);
                  return (
                    <tr key={repo.full_name}>
                      <td>
                        <button
                          type="button"
                          className={`admin-btn ${enabled ? "admin-btn-primary" : "admin-btn-outline"}`}
                          style={{ padding: "4px 10px", fontSize: 12, width: 80 }}
                          onClick={() => toggleRepo(repo.name)}
                          title={enabled ? "Click to hide" : "Click to show"}
                        >
                          {enabled ? "Enabled" : "Disabled"}
                        </button>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <MdCode style={{ opacity: 0.6 }} />
                          <div>
                            <strong>{repo.name}</strong>
                            {repo.description && (
                              <div style={{ fontSize: 12, opacity: 0.6, maxWidth: 320, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {repo.description}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>{repo.language || "—"}</td>
                      <td><FaStar style={{ color: "#f59e0b" }} /> {repo.stargazers_count}</td>
                      <td><FaCodeBranch /> {repo.forks_count}</td>
                      <td>
                        {new Date(repo.pushed_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p style={{ opacity: 0.6, fontSize: 12, marginTop: 12 }}>
          Tip: only enable the repositories you want visitors to see. Repos you leave disabled stay on GitHub but are hidden from the portfolio.
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
        <button type="submit" disabled={saving} className="admin-btn admin-btn-primary">
          <MdSave size={18} />
          <span>{saving ? "Saving Changes..." : "Save GitHub Settings"}</span>
        </button>
      </div>
    </form>
  );
};