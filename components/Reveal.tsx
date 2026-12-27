"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={false}
    viewport={{ once: true, amount: 0.12 }} whileInView="visible"
    variants={{visible:{y: [16,0], transition:{ duration: .54, ease: "easeOut" }}}}>
    {children}
  </motion.div>;
}
