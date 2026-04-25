import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { images, stats } from "../data";

const word = (text, delay) => (
  <motion.span
    className="inline-block"
    initial={{ y: "110%", opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {text}
  </motion.span>
);

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Parallax image */}
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-void/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/20 via-transparent to-void z-10" />
        <img
          src={images.hero}
          alt="Design workshop"
          className="w-full h-full object-cover"
          style={{ transform: "scale(1.1)" }}
        />
      </motion.div>

      {/* Floating label */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute top-24 right-8 md:right-16 z-20 flex items-center gap-3"
      >
        <span className="w-2 h-2 rounded-full bg-ember animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
          Available for engagements
        </span>
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-20 px-6 md:px-16 pb-16 md:pb-20"
      >
        <div className="overflow-hidden mb-1">
          {word("Dr. Arjun Mehta", 0.2)}
        </div>

        <h1 className="font-display font-light leading-[0.95] tracking-tight mb-8" style={{ fontSize: "clamp(3.5rem, 10vw, 8.5rem)" }}>
          <div className="overflow-hidden">
            {word("Design", 0.4)}
            <span className="text-ember italic"> {word("Thinking", 0.5)}</span>
          </div>
          <div className="overflow-hidden">
            {word("Professor", 0.65)}
          </div>
          <div className="overflow-hidden">
            <span className="text-stroke text-display font-light">
              {word("& Mentor", 0.8)}
            </span>
          </div>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <p className="text-steel font-light text-lg max-w-sm leading-relaxed">
            I teach leaders to ask better questions — and build answers that last.
          </p>

          <div className="flex gap-8 md:gap-12">
            {stats.map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl md:text-4xl font-light text-frost leading-none">{s.n}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-steel mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-steel">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-ember to-transparent"
        />
      </motion.div>
    </section>
  );
}
