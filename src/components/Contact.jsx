import React, { useState } from "react";
import { motion } from "framer-motion";

const purposes = ["Innovation Consulting", "Academic Collaboration", "Startup Advisory", "Speaking / Workshop", "Media Enquiry"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", purpose: "", message: "" });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", purpose: "", message: "" });
  };

  const inputClass = "w-full bg-transparent border-b border-white/15 py-4 text-frost text-sm font-light placeholder-steel/50 focus:outline-none focus:border-ember transition-colors duration-300";

  return (
    <section id="contact" className="py-32 px-6 md:px-16 bg-void relative overflow-hidden">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[20vw] font-light text-frost/[0.02] whitespace-nowrap">
          Let's Talk
        </span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">008 / Contact</span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl md:text-8xl font-light text-frost leading-tight mb-4"
        >
          Build something<br />
          <em className="italic text-ember">that matters.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-steel font-light mb-16 max-w-md"
        >
          Serious enquiries get a response within 48 hours. I prioritise work aligned with social impact and systemic change.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.9 }}
          onSubmit={submit}
          className="space-y-2"
        >
          <div className="grid md:grid-cols-2 gap-x-12">
            <input className={inputClass} placeholder="Your name" value={form.name}
              onChange={e => set("name", e.target.value)} required />
            <input className={inputClass} type="email" placeholder="Your email" value={form.email}
              onChange={e => set("email", e.target.value)} required />
          </div>

          <select
            className={inputClass + " appearance-none"}
            value={form.purpose}
            onChange={e => set("purpose", e.target.value)}
            required
            style={{ background: "transparent" }}
          >
            <option value="" style={{ background: "#050507" }}>What brings you here?</option>
            {purposes.map(p => (
              <option key={p} value={p} style={{ background: "#050507" }}>{p}</option>
            ))}
          </select>

          <textarea
            className={inputClass + " resize-none"}
            placeholder="Tell me about your challenge..."
            rows={4}
            value={form.message}
            onChange={e => set("message", e.target.value)}
            required
          />

          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <motion.button
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              data-hover
              className={`flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] border px-8 py-4 transition-all duration-300 ${
                sent
                  ? "border-emerald-500 text-emerald-500"
                  : "border-ember text-ember hover:bg-ember hover:text-void"
              }`}
            >
              {sent ? "Message Sent ✓" : "Send Message"}
              {!sent && <span className="text-base">→</span>}
            </motion.button>

            <div className="flex gap-8">
              {[
                { label: "Email", val: "arjun@iitb.ac.in" },
                { label: "LinkedIn", val: "/drarjunmehta" },
                { label: "Twitter", val: "@arjunmehta_dt" },
              ].map(link => (
                <div key={link.label}>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-steel mb-1">{link.label}</div>
                  <a href="#" className="text-frost/60 text-xs hover:text-ember transition-colors" data-hover>{link.val}</a>
                </div>
              ))}
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
