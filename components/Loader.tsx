"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="
          fixed
          inset-0
          bg-black
          z-[9999]
          flex
          items-center
          justify-center
          "
        >
          <div className="text-center">
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="
              text-7xl
              font-black
              text-orange-400
              tracking-widest
              "
            >
              DEVARC
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-4 text-gray-400 text-sm uppercase tracking-[4px]"
            >
              Engineering Secure Digital Infrastructure
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
