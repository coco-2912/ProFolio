import React from "react";
import { motion } from "framer-motion";
import { images, timeline } from "../data";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-16 bg-void">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div {...reveal()} className="flex items-center gap-4 mb-20">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">002 / About</span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left – image */}
          <motion.div {...reveal(0.1)} className="relative">
            <div className="relative overflow-hidden aspect-[3/4]">
              <img
                src={images.about}
                alt="Dr. Arjun Mehta"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
              {/* Floating credential box */}
              <div className="absolute bottom-6 left-6 glass-card p-4">
                <div className="font-mono text-[10px] text-ember uppercase tracking-widest mb-1">Currently at</div>
                <div className="font-display text-lg text-frost font-light">IIT Bombay</div>
                <div className="text-xs text-steel mt-0.5">Professor & Head, Innovation Lab</div>
              </div>
            </div>

            {/* Decorative element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-8 -right-8 w-20 h-20 border border-ember/20 rounded-full hidden md:block"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ember" />
            </motion.div>
          </motion.div>

          {/* Right – content */}
          <div>
            <motion.h2 {...reveal(0.15)} className="font-display text-5xl md:text-6xl font-light text-frost leading-tight mb-8">
              Where curiosity<br />
              <em className="italic text-ember">becomes craft</em>
            </motion.h2>

            <motion.p {...reveal(0.2)} className="text-steel text-lg font-light leading-relaxed mb-12 max-w-lg">
              I've spent 18 years at the intersection of human behaviour and systemic change. My classroom is wherever the problem is — a hospital corridor, a factory floor, a pitch deck at 2am.
            </motion.p>

            {/* Timeline */}
            <motion.div {...reveal(0.25)} className="space-y-0 border-t border-white/8">
              {timeline.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-6 py-5 border-b border-white/8 group hover:border-ember/30 transition-colors cursor-default"
                >
                  <div className="font-mono text-[10px] text-steel w-20 flex-shrink-0 pt-1">{t.year}</div>
                  <div className="flex-1">
                    <div className="text-frost text-sm font-medium group-hover:text-ember transition-colors">{t.role}</div>
                    <div className="text-steel text-xs mt-0.5">{t.place}</div>
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                    className="w-6 h-px bg-ember self-center origin-left"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
