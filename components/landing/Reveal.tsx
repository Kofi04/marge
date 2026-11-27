"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/tokens";

/** Fades its children in once, when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: EASE as unknown as [number, number, number, number], delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}
