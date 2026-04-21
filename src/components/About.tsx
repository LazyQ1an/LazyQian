"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
              About
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <p className="text-base leading-relaxed text-muted mb-6">
                I'm a developer who believes in the elegance of simplicity. I
                craft interfaces and build systems that prioritize clarity over
                complexity, function over form — though the best designs achieve
                both.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Currently focused on full-stack development, with deep
                experience in modern JavaScript ecosystems. I value clean
                architecture, thoughtful APIs, and interfaces that respect the
                user's attention.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-4">Focus areas</h3>
              <ul className="space-y-3">
                {[
                  "Full-stack web applications",
                  "Design systems & component libraries",
                  "Developer tools & CLI utilities",
                  "Performance optimization",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-foreground shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
