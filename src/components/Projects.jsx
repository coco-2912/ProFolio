import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="work" className="py-32 px-6 md:px-16 bg-void">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">004 / Selected Work</span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        <div className="space-y-4">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onHoverStart={() => setActive(i)}
              onHoverEnd={() => setActive(null)}
              className="relative group overflow-hidden cursor-default"
            >
              <div className="relative h-48 md:h-64 overflow-hidden">
                {/* Image */}
                <motion.img
                  src={p.image}
                  alt={p.title}
                  animate={{ scale: active === i ? 1.05 : 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-void/90 via-void/60 to-transparent" />

                {/* Content overlay */}
                <div className="absolute inset-0 flex items-center px-8 md:px-12">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="font-mono text-[10px] text-ember tracking-widest">{p.num}</span>
                      <span className="font-mono text-[10px] text-steel tracking-widest uppercase">{p.tag}</span>
                      <span className="font-mono text-[10px] text-steel/50">{p.year}</span>
                    </div>
                    <h3 className="font-display text-3xl md:text-5xl font-light text-frost leading-tight mb-3">
                      {p.title}
                    </h3>
                    <AnimatePresence>
                      {active === i && (
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.3 }}
                          className="text-steel text-sm font-light max-w-md"
                        >
                          {p.desc}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Metrics */}
                  <div className="hidden md:flex gap-10 flex-shrink-0">
                    {p.metrics.map((m, mi) => (
                      <motion.div
                        key={mi}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: active === i ? 1 : 0.4, x: 0 }}
                        transition={{ delay: mi * 0.08 }}
                      >
                        <div className="font-display text-4xl font-light text-ember leading-none">{m.n}</div>
                        <div className="font-mono text-[10px] text-steel uppercase tracking-widest mt-1">{m.l}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom progress line */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-ember"
                  animate={{ scaleX: active === i ? 1 : 0 }}
                  style={{ transformOrigin: "left" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
