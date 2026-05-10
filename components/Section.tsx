"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  tone = "default",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "petrol";
}) {
  const bg =
    tone === "muted"
      ? "bg-petrol-50/40"
      : tone === "petrol"
      ? "bg-petrol-900 text-white"
      : "";
  return (
    <section id={id} className={`py-20 sm:py-24 ${bg} ${className}`}>
      <div className="container-tight">{children}</div>
    </section>
  );
}

export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
