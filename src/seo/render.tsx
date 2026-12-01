import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route } from "react-router-dom";
import Home4Page from "@/pages/Home4Page";
import ProjectDetailsPage from "@/portfolio/ProjectDetailsPage";
import { PROJECTS } from "@/portfolio/portfolioData";
import { SITE_ORIGIN } from "./PortfolioMeta";
export const siteOrigin = SITE_ORIGIN;

export const paths = ["/", ...PROJECTS.map(project => "/projects/" + project.id)];

export function render(path: string) {
  return renderToString(
    <html><head /><body><div id="root"><StaticRouter location={path}><Routes>
      <Route path="/" element={<Home4Page />} />
      <Route path="/projects/:id" element={<ProjectDetailsPage />} />
    </Routes></StaticRouter></div></body></html>
  );
}
