"use client";

import { motion } from "framer-motion";

export default function Marketing() {
  return (
    <section className="py-40 relative z-10 overflow-hidden bg-black/40 border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-transparent to-orange-500/5 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Main large three-part headline */}
        <div className="space-y-4 mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight"
          >
            Your Vision.
          </motion.h2>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-orange-400"
          >
            Our Engineering.
          </motion.h2>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight gold-glow-text"
            style={{
              textShadow: "0 0 40px rgba(255,122,0,0.3)"
            }}
          >
            One Powerful Product.
          </motion.h2>
        </div>

        {/* Detailed description cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="skeuo rounded-3xl p-10 md:p-16 max-w-4xl mx-auto border border-white/10"
        >
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-medium">
            Whether you're launching a startup, digitizing a school, or streamlining business operations, Devarc transforms your vision into powerful, scalable, and secure software experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
