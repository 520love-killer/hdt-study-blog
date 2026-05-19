"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12 text-center"
    >
      <h2 className="text-3xl sm:text-4xl font-bold gradient-text inline-block">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-400 text-base sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
