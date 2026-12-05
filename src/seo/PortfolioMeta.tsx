import { PROFILE, type ProjectItem } from "@/portfolio/portfolioData";
import { projectVisual } from "@/portfolio/projectVisual";

export const SITE_ORIGIN = "https://amirj.vercel.app";
const home = SITE_ORIGIN + "/";
const photo = "/assets/imgs/aamir-profile.jpg";
const person = {
  "@type": "Person",
  "@id": home + "#person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: home,
  image: SITE_ORIGIN + photo,
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

export default function PortfolioMeta({ project }: { project?: ProjectItem }) {
  const url = project ? SITE_ORIGIN + "/projects/" + project.id : home;
  const title = project ? project.title + " | " + PROFILE.name : PROFILE.name + " | " + PROFILE.role;
  const description = project?.summary ??
    "Explore Aamir Javed’s work as an AI/ML and full-stack software engineer in Pakistan, including RAG systems, video analysis with FastAPI, and CRM platforms.";
  const visual = project ? projectVisual(project) : undefined;
  const image = visual?.src && !visual.src.endsWith(".svg") ? visual : { src: photo, alt: PROFILE.name };
  const breadcrumb = project && {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Aamir Javed’s portfolio", item: home },
      { "@type": "ListItem", position: 2, name: project.title, item: url },
    ],
  };
  const page = project ? {
    "@type": "WebPage", "@id": url + "#page", url, name: title, description,
    breadcrumb: { "@id": url + "#breadcrumbs" },
    mainEntity: {
      ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
      "@type": project.githubUrl ? "SoftwareSourceCode" : "CreativeWork", "@id": url + "#project", name: project.title,
      description, author: { "@id": person["@id"] }, keywords: project.tags,
      image: SITE_ORIGIN + visual!.src,
      ...(project.githubUrl || project.liveUrl ? { sameAs: [project.githubUrl, project.liveUrl].filter(Boolean) } : {}),
    },
  } : {
    "@type": "ProfilePage", "@id": home + "#page", url, name: title, description,
    mainEntity: { "@id": person["@id"] },
  };
  const website = { "@type": "WebSite", "@id": home + "#website", url: home, name: "Aamir Javed", author: { "@id": person["@id"] } };
  const schema = { "@context": "https://schema.org", "@graph": [person, { ...page, isPartOf: { "@id": website["@id"] } }, website, ...(breadcrumb ? [breadcrumb] : [])] };

  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:type" content={project ? "website" : "profile"} />
    <meta property="og:site_name" content="Aamir Javed’s Portfolio" />
    <meta property="og:url" content={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={SITE_ORIGIN + image.src} />
    <meta property="og:image:alt" content={image.alt} />
    <meta name="twitter:card" content={image.src === photo ? "summary" : "summary_large_image"} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
    }} />
  </>;
}
