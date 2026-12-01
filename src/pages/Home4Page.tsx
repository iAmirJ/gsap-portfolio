import PortfolioCursor from "@/portfolio/PortfolioCursor";
import { useEffect, useRef, useState } from "react";
import PageMeta from "@/seo/PageMeta";
import "@/styles/portfolio.css";
import Navbar from "@/portfolio/Navbar";
import HeroSection from "@/portfolio/HeroSection";
import SkillsSection from "@/portfolio/SkillsSection";
import ExperienceSection from "@/portfolio/ExperienceSection";
import ProjectsSection from "@/portfolio/ProjectsSection";
import CredentialsSection from "@/portfolio/CredentialsSection";
import ContactSection from "@/portfolio/ContactSection";
import PortfolioFooter from "@/portfolio/PortfolioFooter";

export default function Home4Page() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("swe-portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "light";
  });

  const shellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    document.documentElement.setAttribute("data-bs-theme", theme);
    try {
      window.localStorage.setItem("swe-portfolio-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !shellRef.current) return;

    let ctx: { revert: () => void } | null = null;
    let mounted = true;

    const initGsap = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);
      if (!mounted || !shellRef.current) return;

      ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>(".swe-reveal");
        items.forEach((el) => {
          const siblings = Array.from(el.parentElement?.children || []).filter((node) => node.classList.contains("swe-reveal"));
          const delay = siblings.length > 1 ? Math.min(siblings.indexOf(el) * 0.08, 0.24) : 0;
          gsap.from(el, {
            y: 30,
            delay,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });
      }, shellRef);
    };

    void initGsap();

    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div ref={shellRef} className="swe-shell" data-swe-theme={theme}>
      <PageMeta
        title="Aamir Javed | AI/ML & Full-Stack Software Engineer"
        description="Portfolio of Aamir Javed — AI/ML and Full-Stack Software Engineer specializing in GenAI, RAG Pipelines, LangGraph Agents, FastAPI, MERN, and Next.js architectures."
      />
      <PortfolioCursor />
      <div className="swe-bg-grid" aria-hidden="true" />
      <div className="swe-ambient-glow" aria-hidden="true" />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <PortfolioFooter />
    </div>
  );
}
