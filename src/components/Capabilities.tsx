"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ANIM, EASE_OUT } from "./animation-config";

const capabilities = [
  {
    title: "全端開發",
    description: "是一個全棧打工人",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    title: "應用設計",
    description: "Tauri，Electron萌新",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: "高效工作",
    description: "24/7 全天在綫，請隨時騷擾我",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: "熟練運用",
    description: "熟練掌握java,kotlin,python...名稱",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
];

export default function Capabilities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-44 md:py-60 px-6">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={ANIM.enter.initial}
          animate={isInView ? ANIM.enter.animate : {}}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
              能力
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                initial={ANIM.card.initial}
                animate={isInView ? ANIM.card.animate : {}}
                transition={ANIM.card.transition(index)}
                whileHover={ANIM.hover}
                whileTap={ANIM.tap}
                className="group p-5 border border-border rounded-xl bg-card-bg hover:border-foreground/30 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-foreground/30 focus:ring-offset-2 focus:ring-offset-background hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
              >
                <div className="mb-4 text-muted group-hover:text-foreground transition-colors duration-200">
                  {item.icon}
                </div>
                <h3 className="text-sm font-medium mb-2 text-foreground tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-muted/80 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
