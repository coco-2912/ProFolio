import React from "react";
import { motion } from "framer-motion";
import { images, testimonials, stats } from "../data";

export default function Mentorship() {
  return (
    <section id="mentorship" className="py-32 px-6 md:px-16 bg-void">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">006 / Mentorship</span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        {/* Full-bleed image with stats overlay */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-80 md:h-96 overflow-hidden mb-20"
        >
          <img src={images.mentorship} alt="Mentorship" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-void/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <div className="font-display text-5xl md:text-6xl font-light text-ember leading-none">{s.n}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-steel mt-2">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="glass-card p-7 relative overflow-hidden cursor-default group"
            >
              {/* Gradient corner */}
              <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${t.grad} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.grad} flex items-center justify-center font-display text-base font-semibold text-white mb-5`}>
                {t.initials}
              </div>

              <blockquote className="font-display text-base font-light italic text-frost/80 leading-relaxed mb-5">
                "{t.quote}"
              </blockquote>

              <div className="font-mono text-[10px] text-frost uppercase tracking-widest">{t.name}</div>
              <div className="text-steel text-xs mt-0.5">{t.role}</div>
              <div className="text-ember text-xs mt-2 font-mono">{t.outcome}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
