import ClientQuestions from "@/portfolio/ClientQuestions";
import PortfolioChat from "@/portfolio/PortfolioChat";
import { useInquiry } from "@/portfolio/useInquiry";
import PortfolioCursor from "@/portfolio/PortfolioCursor";
import { useEffect, useRef } from "react";
import PortfolioMeta from "@/seo/PortfolioMeta";
import { usePortfolioTheme } from "@/portfolio/usePortfolioTheme";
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
  const inquiry = useInquiry();
  const { theme, toggleTheme } = usePortfolioTheme();

  const shellRef = useRef<HTMLDivElement | null>(null);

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
        // 1. Staggered hero entrance
        const heroItems = gsap.utils.toArray<HTMLElement>(".swe-hero .swe-reveal");
        if (heroItems.length) {
          gsap.from(heroItems, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        gsap.from(".swe-title-mask > span", {
          yPercent: 105, duration: 0.8, stagger: 0.09, ease: "power3.out", clearProps: "transform",
        });
        gsap.from(".swe-metric-arc path", {
          strokeDashoffset: 1, duration: 1, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".swe-hero-metrics", start: "top 92%", once: true },
        });
        gsap.utils.toArray<HTMLElement>(".swe-project-cover").forEach((cover) => {
          gsap.from(cover, {
            clipPath: "inset(0 0 65% 0)", duration: 0.65, ease: "power3.out",
            clearProps: "clipPath", scrollTrigger: { trigger: cover, start: "top 96%", once: true },
          });
        });

        // 2. Animated metric counters (e.g. 3+, 10+, 4)
        const metricEls = gsap.utils.toArray<HTMLElement>(".swe-metric-value");
        metricEls.forEach((el) => {
          const raw = el.textContent?.trim() ?? "";
          const match = raw.match(/^(\d+)(.*)$/);
          if (!match) return;
          const target = Number(match[1]);
          const suffix = match[2] ?? "";
          const state = { val: 0 };
          gsap.to(state, {
            val: target,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(state.val)}${suffix}`;
            },
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          });
        });

        // 3. Smooth scroll reveals for sections below hero
        const items = gsap.utils.toArray<HTMLElement>("section:not(.swe-hero) .swe-reveal");
        items.forEach((el) => {
          const siblings = Array.from(el.parentElement?.children || []).filter((node) =>
            node.classList.contains("swe-reveal"),
          );
          const delay = siblings.length > 1 ? Math.min(siblings.indexOf(el) * 0.08, 0.24) : 0;
          gsap.from(el, {
            y: 26,
            delay,
            opacity: 0,
            duration: 0.72,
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

  return (
    <div ref={shellRef} className="swe-shell" data-swe-theme={theme}>
      <PortfolioMeta />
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
        <ClientQuestions />
        <ContactSection inquiry={inquiry} />
      </main>

      <PortfolioChat inquiry={inquiry} />
      <PortfolioFooter />
    </div>
  );
}
