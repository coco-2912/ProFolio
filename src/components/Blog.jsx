import React from "react";
import { motion } from "framer-motion";
import { blogs } from "../data";

export default function Blog() {
  return (
    <section className="py-32 px-6 md:px-16 bg-mist">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">007 / Writing</span>
          <div className="flex-1 h-px bg-white/8" />
          <span className="font-display text-5xl md:text-7xl font-light text-frost/8">Ideas</span>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((b, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer"
              data-hover
            >
              <div className="overflow-hidden aspect-video mb-4 relative">
                <motion.img
                  src={b.image}
                  alt={b.title}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-void/40 group-hover:bg-void/20 transition-colors duration-500" />
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-[9px] uppercase tracking-widest bg-ember text-void px-2 py-1">
                    {b.cat}
                  </span>
                </div>
              </div>

              <div className="font-mono text-[10px] text-steel mb-2 tracking-widest">{b.date}</div>
              <h3 className="font-display text-xl font-light text-frost leading-snug group-hover:text-ember transition-colors duration-300">
                {b.title}
              </h3>

              <motion.div
                className="mt-3 flex items-center gap-2 text-ember"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
              >
                <span className="font-mono text-[10px] uppercase tracking-widest">Read More</span>
                <span className="text-sm">→</span>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
