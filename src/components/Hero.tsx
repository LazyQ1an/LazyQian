"use client";

import { motion } from "framer-motion";
import { ANIM } from "./animation-config";
import SteamStatus from "./SteamStatus";
import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-32 pb-24">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={ANIM.enter.initial}
          animate={ANIM.enter.animate}
          transition={ANIM.enter.transition(0)}
        >
          <div className="mb-10">
            <SteamStatus />
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight mb-8">
            LazyQian
          </h1>
        </motion.div>

        <motion.p
          initial={ANIM.enter.initial}
          animate={ANIM.enter.animate}
          transition={ANIM.enter.transition(0.08)}
          className="text-lg md:text-xl text-muted leading-relaxed mb-10 max-w-xl"
        >
          Developer & Gay & Furry
        </motion.p>

        <motion.p
          initial={ANIM.enter.initial}
          animate={ANIM.enter.animate}
          transition={ANIM.enter.transition(0.16)}
          className="text-base text-muted/70 leading-relaxed mb-14 max-w-xl"
        >
          A person spinning lonely at the crossroads.
        </motion.p>

        <motion.div
          initial={ANIM.enter.initial}
          animate={ANIM.enter.animate}
          transition={ANIM.enter.transition(0.24)}
          className="flex flex-wrap gap-4"
        >
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 active:scale-[0.97] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-foreground/30 focus:ring-offset-2 focus:ring-offset-background"
          >
            GitHub
            <svg
              className="ml-2 w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center px-6 py-2.5 border border-border text-sm font-medium rounded-lg hover:border-foreground/40 active:scale-[0.97] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-foreground/30 focus:ring-offset-2 focus:ring-offset-background"
          >
            Contact
          </a>
        </motion.div>
      </div>
    </section>
  );
}
