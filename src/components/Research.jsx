import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { publications, awards } from "../data";

const typeColor = { Book: "#a78bfa", Paper: "#4ecdc4", Patent: "#e8673a" };

export default function Research() {
  const [open, setOpen] = useState(null);

  return (
    <section id="research" className="py-32 px-6 md:px-16 bg-mist">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">005 / Research</span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* Publications */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl font-light text-frost mb-10"
            >
              Publications &<br />Patents
            </motion.h2>

            <div className="space-y-0">
              {publications.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="border-t border-white/8 last:border-b"
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full text-left py-5 flex items-start gap-4 group cursor-default"
                    data-hover
                  >
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest mt-1 w-12 flex-shrink-0"
                      style={{ color: typeColor[p.type] }}
                    >
                      {p.type}
                    </span>
                    <span className="flex-1 text-frost text-sm font-light group-hover:text-ember transition-colors leading-snug">
                      {p.title}
                    </span>
                    <span className="text-steel text-lg ml-2 flex-shrink-0 transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-16 pb-5">
                          <p className="text-steel text-xs leading-relaxed">{p.pub}</p>
                          {p.note && <p className="text-ember text-xs mt-1">{p.note}</p>}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl font-light text-frost mb-10"
            >
              Awards &<br />Recognition
            </motion.h2>

            <div className="space-y-6">
              {awards.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  whileHover={{ x: 6 }}
                  className="flex gap-6 items-start group cursor-default"
                >
                  <span className="font-mono text-[10px] text-ember w-10 flex-shrink-0 pt-1">{a.year}</span>
                  <div>
                    <div className="text-frost text-sm font-light group-hover:text-ember transition-colors">{a.title}</div>
                    <div className="text-steel text-xs mt-0.5">{a.by}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
