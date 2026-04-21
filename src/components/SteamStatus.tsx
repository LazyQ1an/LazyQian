"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type SteamStatusType = "online" | "playing" | "offline" | "loading" | "error";

interface SteamData {
  status: "online" | "playing" | "offline";
  game: string | null;
  personaState: number;
  avatar: string;
  personaname: string;
}

export default function SteamStatus() {
  const [data, setData] = useState<SteamData | null>(null);
  const [status, setStatus] = useState<SteamStatusType>("loading");

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/steam");
      if (!res.ok) {
        setStatus("error");
        return;
      }
      const json = await res.json();
      setData(json);
      setStatus(json.status);
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const statusText =
    status === "loading"
      ? "Checking Steam status..."
      : status === "error"
        ? "Steam unavailable"
        : status === "playing"
          ? `正在玩 ${data?.game}`
          : status === "online"
            ? "線上"
            : "離線";

  const dotColor =
    status === "playing" || status === "online"
      ? "bg-green-500"
      : status === "loading"
        ? "bg-muted animate-pulse"
        : "bg-muted/40";

  const showPing = status === "playing" || status === "online";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0 }}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-border rounded-full bg-card-bg">
        <span className="relative flex h-2 w-2">
          {showPing && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${dotColor}`}
          />
        </span>
        <span className="text-xs font-medium text-muted">{statusText}</span>
      </div>
    </motion.div>
  );
}
