import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-void border-t border-white/5 px-6 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <a href="#hero" className="font-display text-2xl font-light text-frost/30 hover:text-ember transition-colors">
        AM<span className="text-ember">.</span>
      </a>
      <motion.button
        whileHover={{ y: -2 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel hover:text-ember transition-colors flex items-center gap-2"
        data-hover
      >
        Back to top <span>↑</span>
      </motion.button>
      <p className="font-mono text-[10px] text-steel/40 tracking-wider">
        © 2025 Dr. Arjun Mehta · IIT Bombay
      </p>
    </footer>
  );
}
