"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { EASE_OUT } from "./animation-config";

interface LanguageStat {
  name: string;
  value: number;
}

const COLORS = [
  "#e5e5e5",
  "#a3a3a3",
  "#737373",
  "#525252",
  "#404040",
  "#262626",
];

function SkeletonChart() {
  return (
    <div className="flex flex-col items-center gap-6 py-8 animate-pulse">
      <div className="w-40 h-40 rounded-full bg-border" />
      <div className="flex gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-border" />
            <div className="h-3 w-12 bg-border rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LanguageStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [languages, setLanguages] = useState<LanguageStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/languages")
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((data: LanguageStat[]) => {
        setLanguages(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="stack" className="py-32 md:py-44 px-6">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
              技術
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {loading ? (
            <SkeletonChart />
          ) : languages.length === 0 ? (
            <p className="text-sm text-muted/60 py-8 text-center">
              暫無數據
            </p>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
              className="flex flex-col items-center"
            >
              <div className="relative w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={languages}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                      strokeWidth={0}
                      startAngle={90}
                      endAngle={-270}
                    >
                      {languages.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      cursor={{ fill: "transparent" }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="px-3 py-1.5 bg-background border border-border rounded-lg text-xs shadow-sm">
                              <span className="text-foreground font-medium">
                                {payload[0].name}
                              </span>
                              <span className="text-muted ml-1.5">
                                {payload[0].value}%
                              </span>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-xs text-muted/30 font-mono">LANG</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-5 mt-6">
                {languages.map((lang, index) => (
                  <div
                    key={lang.name}
                    className="flex items-center gap-2 group cursor-default"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full transition-transform duration-200 group-hover:scale-125"
                      style={{
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />
                    <span className="text-xs text-muted/70">
                      {lang.name}
                    </span>
                    <span className="text-xs text-muted/40 font-mono">
                      {lang.value}%
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted/30 mt-8">
                Based on recent GitHub activity
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
