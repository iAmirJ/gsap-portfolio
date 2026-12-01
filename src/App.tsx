import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home4Page from "@/pages/Home4Page";
import ProjectDetailsPage from "@/portfolio/ProjectDetailsPage";

const LegacyRoutes = lazy(() => import("./LegacyRoutes"));

export default function App() {
  return <Routes>
    <Route path="/" element={<Home4Page />} />
    <Route path="/projects/:id" element={<ProjectDetailsPage />} />
    <Route path="/index-4" element={<Navigate replace to="/" />} />
    <Route path="/index-4-dark" element={<Navigate replace to="/" />} />
    <Route path="*" element={<Suspense fallback={null}><LegacyRoutes /></Suspense>} />
  </Routes>;
}
