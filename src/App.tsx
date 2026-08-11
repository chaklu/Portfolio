import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { Analytics } from "@vercel/analytics/react";
import NotFound from "./components/NotFound";
import { LoadingProvider } from "./context/LoadingProvider";
import { PortfolioProvider } from "./context/PortfolioContext";
import { AuthProvider, useAuth } from "./admin/context/AuthContext";
import { AdminLayout } from "./admin/AdminLayout";
import { AdminLogin } from "./admin/AdminLogin";
import { Dashboard } from "./admin/Dashboard";
import { AboutManager } from "./admin/AboutManager";
import { ProjectsManager } from "./admin/ProjectsManager";
import { SkillsManager } from "./admin/SkillsManager";
import { ExperienceManager } from "./admin/ExperienceManager";
import { ServicesManager } from "./admin/ServicesManager";
import { SocialLinksManager } from "./admin/SocialLinksManager";
import { ResumeManager } from "./admin/ResumeManager";
import { MessagesManager } from "./admin/MessagesManager";
import { GithubManager } from "./admin/GithubManager";
import { TechStackManager } from "./admin/TechStackManager";

const MainContainer = lazy(() => import("./components/MainContainer"));

// Protected Route Guard for Admin Panel
const ProtectedAdminRoute = () => {
  const { admin, loading } = useAuth();

  if (loading) {
    return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>Verifying session...</div>;
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout />;
};

const PublicPortfolio = () => (
  <PortfolioProvider>
    <LoadingProvider>
      <Suspense fallback={null}>
        <MainContainer />
      </Suspense>
    </LoadingProvider>
  </PortfolioProvider>
);

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public 3D Portfolio */}
          <Route path="/" element={<PublicPortfolio />} />

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin CMS Panel */}
          <Route path="/admin" element={<ProtectedAdminRoute />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="about" element={<AboutManager />} />
            <Route path="projects" element={<ProjectsManager />} />
            <Route path="skills" element={<SkillsManager />} />
            <Route path="experience" element={<ExperienceManager />} />
            <Route path="services" element={<ServicesManager />} />
            <Route path="social-links" element={<SocialLinksManager />} />
            <Route path="resume" element={<ResumeManager />} />
            <Route path="github" element={<GithubManager />} />
            <Route path="tech-stack" element={<TechStackManager />} />
            <Route path="messages" element={<MessagesManager />} />
          </Route>

          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </AuthProvider>
  );
};

export default App;
