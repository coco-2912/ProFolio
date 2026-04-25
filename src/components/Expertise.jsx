import React from "react";
import { motion } from "framer-motion";
import { expertise } from "../data";

export default function Expertise() {
  return (
    <section className="py-32 px-6 md:px-16 bg-mist">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">003 / Expertise</span>
          <div className="flex-1 h-px bg-white/8" />
          <span className="font-display text-5xl md:text-7xl font-light text-frost/10">4 Fields</span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-px bg-white/5">
          {expertise.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              className="p-10 bg-mist group cursor-default transition-colors duration-300 relative overflow-hidden"
            >
              {/* Hover line */}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 origin-left"
                style={{ backgroundColor: e.color }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
              />

              <div className="font-mono text-[11px] tracking-[0.2em] mb-8" style={{ color: e.color }}>
                {e.icon}
              </div>
              <h3 className="font-display text-4xl font-light text-frost mb-4 leading-tight group-hover:text-ember transition-colors duration-300">
                {e.title}
              </h3>
              <p className="text-steel text-sm font-light leading-relaxed">{e.sub}</p>

              {/* Big ghost number */}
              <div
                className="absolute -bottom-4 -right-2 font-display text-9xl font-light opacity-5 select-none leading-none"
                style={{ color: e.color }}
              >
                {e.icon}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
