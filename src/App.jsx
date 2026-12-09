import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAdminAuth } from "./admin/context/AdminAuthContext";
import Layout from "./components/Layout";
import PageLoader from "./components/PageLoader";

// Public pages (each one is loaded on demand)
const Home = lazy(() => import("./pages/Home/Home"));
const About = lazy(() => import("./pages/About/About"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const Societies = lazy(() => import("./pages/Societies/Societies"));
const CampusInfo = lazy(() => import("./pages/CampusInfo/CampusInfo"));
const NoticeBoard = lazy(() => import("./pages/NoticeBoard/NoticeBoard"));
const EMagazine = lazy(() => import("./pages/EMagazine/EMagazine"));
const Projects = lazy(() => import("./pages/Projects/Projects"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

// Admin pages
const AdminLogin = lazy(() => import("./admin/pages/AdminLogin"));
const AdminShell = lazy(() => import("./admin/components/AdminShell"));
const Dashboard = lazy(() => import("./admin/pages/Dashboard"));
const HomeEditor = lazy(() => import("./admin/pages/HomeEditor"));
const AboutEditor = lazy(() => import("./admin/pages/AboutEditor"));
const Notices = lazy(() => import("./admin/pages/Notices"));
const Magazines = lazy(() => import("./admin/pages/Magazines"));
const AdminProjects = lazy(() => import("./admin/pages/Projects"));
const AdminCampusInfo = lazy(() => import("./admin/pages/CampusInfo"));
const ContactMessages = lazy(() => import("./admin/pages/ContactMessages"));
const SocietyManager = lazy(() => import("./admin/pages/SocietyManager"));
const AdminSettings = lazy(() => import("./admin/components/AdminSettings"));

function Protected({ children }) {
  const { isAuthed, loading } = useAdminAuth();

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return isAuthed ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/societies" element={<Societies />} />
          <Route path="/societies/:societyKey" element={<Societies />} />
          <Route path="/campus-info" element={<CampusInfo />} />
          <Route path="/notice-board" element={<NoticeBoard />} />
          <Route path="/e-magazine" element={<EMagazine />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* ADMIN LOGIN */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <Protected>
              <AdminShell />
            </Protected>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="home" element={<HomeEditor />} />
          <Route path="about" element={<AboutEditor />} />
          <Route path="notices" element={<Notices />} />
          <Route path="magazines" element={<Magazines />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="campus-info" element={<AdminCampusInfo />} />
          <Route path="contact-messages" element={<ContactMessages />} />
          <Route path="societies/:societyKey" element={<SocietyManager />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
