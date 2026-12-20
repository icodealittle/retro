import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import HomePage from "./pages/HomePage";

// Home is in the main bundle; other pages load on demand.
const WorkPage = lazy(() => import("./pages/WorkPage"));
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const LabPage = lazy(() => import("./pages/LabPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          {/* /portfolio is the canonical Work route, kept for existing links. */}
          <Route path="portfolio" element={<WorkPage />} />
          <Route path="work" element={<Navigate to="/portfolio" replace />} />
          <Route path="project/:id" element={<CaseStudyPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="lab" element={<LabPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
