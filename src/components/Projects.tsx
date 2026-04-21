"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ANIM, EASE_OUT } from "./animation-config";

interface Project {
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  topics: string[];
}

const FALLBACK_PROJECTS: Project[] = [
  {
    name: "lazyqian.dev",
    description: "個人主頁，使用 Next.js 與 TailwindCSS 打造的極簡作品集。",
    html_url: "https://github.com/LazyQ1an",
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: new Date().toISOString(),
    topics: ["nextjs", "tailwindcss"],
    featured: true,
  } as Project & { featured?: boolean },
  {
    name: "more-projects",
    description: "更多專案即將公開，敬請期待。",
    html_url: "https://github.com/LazyQ1an",
    language: null,
    stargazers_count: 0,
    updated_at: new Date().toISOString(),
    topics: [],
  },
];

function SkeletonCard() {
  return (
    <div className="p-6 border border-border rounded-xl bg-card-bg animate-pulse">
      <div className="h-5 bg-border rounded w-32 mb-4" />
      <div className="h-4 bg-border rounded w-full mb-3" />
      <div className="h-4 bg-border rounded w-2/3 mb-5" />
      <div className="flex gap-2">
        <div className="h-5 bg-border rounded-full w-16" />
        <div className="h-5 bg-border rounded-full w-12" />
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((data: Project[]) => {
        setProjects(data.length > 0 ? data : (FALLBACK_PROJECTS as Project[]));
        setLoading(false);
      })
      .catch(() => {
        setProjects(FALLBACK_PROJECTS as Project[]);
        setLoading(false);
      });
  }, []);

  return (
    <section id="projects" className="py-32 md:py-44 px-6">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={ANIM.enter.initial}
          animate={isInView ? ANIM.enter.animate : {}}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
              專案
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <p className="text-sm text-muted/60 py-12 text-center">
              專案即將公開，敬請期待。
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {projects.map((project, index) => {
                const isFeatured =
                  index === 0 &&
                  (project as any).featured &&
                  projects.length > 1;
                return (
                  <motion.a
                    key={project.name}
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={ANIM.card.initial}
                    animate={isInView ? ANIM.card.animate : {}}
                    transition={ANIM.card.transition(index)}
                    whileHover={ANIM.hover}
                    whileTap={ANIM.tap}
                    className={`group relative border border-border rounded-xl bg-card-bg hover:border-foreground/30 transition-all duration-200 cursor-pointer hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] focus:outline-none focus:ring-2 focus:ring-foreground/30 focus:ring-offset-2 focus:ring-offset-background ${
                      isFeatured ? "md:col-span-2 p-6 md:p-8" : "p-6"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3
                        className={`font-medium text-foreground tracking-tight ${
                          isFeatured ? "text-lg" : "text-base"
                        }`}
                      >
                        {project.name}
                      </h3>
                      <svg
                        className="w-4 h-4 text-muted/60 group-hover:text-foreground transition-colors flex-shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </div>
                    <p className="text-sm text-muted/80 mb-5 leading-relaxed max-w-prose">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.language && (
                        <span className="text-xs px-3 py-1 border border-border rounded-full text-muted/70">
                          {project.language}
                        </span>
                      )}
                      {project.topics.slice(0, 2).map((topic) => (
                        <span
                          key={topic}
                          className="text-xs px-3 py-1 border border-border rounded-full text-muted/70"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    {project.stargazers_count > 0 && (
                      <div className="flex items-center gap-2 pt-4 border-t border-border">
                        <svg
                          className="w-3.5 h-3.5 text-muted/60"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="text-xs text-muted/60">
                          {project.stargazers_count} stars
                        </span>
                      </div>
                    )}
                  </motion.a>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
