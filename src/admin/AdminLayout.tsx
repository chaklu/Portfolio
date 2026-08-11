import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import {
  MdDashboard,
  MdFolderSpecial,
  MdPsychology,
  MdWorkHistory,
  MdDesignServices,
  MdShare,
  MdEmail,
  MdDescription,
  MdPerson,
  MdLogout,
  MdLightMode,
  MdDarkMode,
  MdMenu,
  MdClose,
  MdLaunch,
  MdLayers,
  MdInsights,
} from "react-icons/md";
import { getTheme, setTheme } from "../utils/theme";
import "./styles/Admin.css";

const navItems = [
  { path: "/admin/dashboard", label: "Dashboard", icon: <MdDashboard /> },
  { path: "/admin/about", label: "About Me", icon: <MdPerson /> },
  { path: "/admin/projects", label: "Projects CMS", icon: <MdFolderSpecial /> },
  { path: "/admin/skills", label: "Skills CMS", icon: <MdPsychology /> },
  { path: "/admin/experience", label: "Experience", icon: <MdWorkHistory /> },
  { path: "/admin/services", label: "Services", icon: <MdDesignServices /> },
  { path: "/admin/social-links", label: "Social Links", icon: <MdShare /> },
  { path: "/admin/resume", label: "Resume CV", icon: <MdDescription /> },
  { path: "/admin/github", label: "GitHub Activity", icon: <MdInsights /> },
  { path: "/admin/tech-stack", label: "Tech Stack", icon: <MdLayers /> },
  { path: "/admin/messages", label: "Messages Inbox", icon: <MdEmail /> },
];

export const AdminLayout: React.FC = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setThemeState] = useState<"dark" | "light">(getTheme());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleAppTheme = () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    setTheme(next);
    setThemeState(next);
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="admin-root">
      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar-open" : ""}`}>
        <div className="admin-brand">
          <span className="admin-logo">CH CMS</span>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="admin-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "admin-nav-active" : ""}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <button
            className="hamburger"
            style={{ display: "flex" }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
          <div className="admin-header-title">
            <h2>Portfolio Admin Panel</h2>
          </div>
          <div className="admin-header-actions">
            <Link to="/" target="_blank" className="admin-btn admin-btn-outline">
              <span>View Site</span>
              <MdLaunch size={16} />
            </Link>
            <button onClick={toggleAppTheme} className="theme-toggle">
              {theme === "dark" ? <MdLightMode /> : <MdDarkMode />}
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{admin?.name || "Admin"}</span>
              <button onClick={handleLogout} className="admin-btn admin-btn-danger" title="Logout">
                <MdLogout size={16} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
