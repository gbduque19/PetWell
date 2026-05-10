"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export default function Section({
  eyebrow,
  title,
  description,
  children,
  id,
  align = "left",
  className = "",
}: Props) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container-page">
        {(eyebrow || title || description) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className={`mb-10 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
          >
            {eyebrow && <span className="chip">{eyebrow}</span>}
            {title && <h2 className="h-section mt-4">{title}</h2>}
            {description && <p className="lede mt-4">{description}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
