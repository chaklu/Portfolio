import { useEffect, useState } from "react";
import "./styles/GitHubActivity.css";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

type User = {
  login: string;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  CSS: "#563d7c",
  Python: "#3572A5",
  HTML: "#e34c26",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const GitHubActivity = () => {
  const { github } = usePortfolio();
  const [profile, setProfile] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [error, setError] = useState(false);

  const username = github?.username?.trim() || "chaklu";
  const repoCount = Math.max(1, github?.repoCount || 6);
  const sectionTitle = github?.sectionTitle?.trim() || "GitHub Activity";
  const sectionEnabled = github?.isActive ?? true;

  useEffect(() => {
    if (!sectionEnabled) return;
    let cancelled = false;
    const load = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=pushed&per_page=${repoCount}`
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error("GitHub request failed");
        const user: User = await userRes.json();
        const repoList: Repo[] = await reposRes.json();
        if (!cancelled) {
          setProfile(user);
          setRepos(repoList);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [username, repoCount, sectionEnabled]);

  if (!sectionEnabled) return null;

  return (
    <div className="github-section" id="github">
      <div className="github-container section-container">
        <h2>
          {sectionTitle.split(" ")[0]}{" "}
          <span>{sectionTitle.split(" ").slice(1).join(" ") || "Activity"}</span>
        </h2>

        {error ? (
          <p className="github-error">
            Couldn't load GitHub data right now.{" "}
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
            >
              View my profile →
            </a>
          </p>
        ) : profile ? (
          <div className="github-wrap">
            <div className="github-profile">
              <img src={profile.avatar_url} alt={profile.name ?? profile.login} />
              <div className="github-profile-info">
                <h3>{profile.name ?? profile.login}</h3>
                <p>{profile.bio}</p>
                <a
                  className="github-follow"
                  href={profile.html_url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                >
                  <FaGithub /> Follow on GitHub
                </a>
              </div>
              <div className="github-stats">
                <div className="github-stat">
                  <span>{profile.public_repos}</span>
                  Repositories
                </div>
                <div className="github-stat">
                  <span>{profile.followers}</span>
                  Followers
                </div>
                <div className="github-stat">
                  <span>{profile.following}</span>
                  Following
                </div>
              </div>
            </div>

            <div className="github-repos">
              {repos.map((repo) => (
                <a
                  className="github-repo"
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                >
                  <div className="github-repo-top">
                    <h4>{repo.name}</h4>
                    <span className="github-repo-raw">{"</>"}</span>
                  </div>
                  <p>
                    {repo.description ??
                      "No description provided — check the repository for details."}
                  </p>
                  <div className="github-repo-meta">
                    {repo.language && (
                      <span className="github-repo-language">
                        <span
                          className="language-dot"
                          style={{
                            background:
                              LANGUAGE_COLORS[repo.language] ?? "#8b949e",
                          }}
                        ></span>
                        {repo.language}
                      </span>
                    )}
                    <span>
                      <FaStar /> {repo.stargazers_count}
                    </span>
                    <span>
                      <FaCodeBranch /> {repo.forks_count}
                    </span>
                    <span className="github-repo-updated">
                      Updated {formatDate(repo.updated_at)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <p className="github-loading">Loading GitHub activity…</p>
        )}
      </div>
    </div>
  );
};
export default GitHubActivity;