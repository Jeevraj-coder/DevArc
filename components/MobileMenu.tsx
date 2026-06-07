"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden p-2 text-white hover:text-orange-400 transition"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={30} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="
            fixed
            inset-0
            bg-black/95
            z-[999]
            flex
            flex-col
            justify-center
            items-center
            gap-10
            backdrop-blur-lg
            "
          >
            <button
              className="absolute top-8 right-8 p-2 text-white hover:text-orange-400 transition"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={35} />
            </button>

            <a
              href="#services"
              onClick={() => setOpen(false)}
              className="text-3xl font-bold hover:text-orange-400 transition"
            >
              Services
            </a>
            <a
              href="#why-devarc"
              onClick={() => setOpen(false)}
              className="text-3xl font-bold hover:text-orange-400 transition"
            >
              Why Devarc
            </a>
            <a
              href="#process"
              onClick={() => setOpen(false)}
              className="text-3xl font-bold hover:text-orange-400 transition"
            >
              Process
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-3xl font-bold hover:text-orange-400 transition"
            >
              Contact
            </a>
            <button
              onClick={() => setOpen(false)}
              className="
              px-8 py-4
              rounded-xl
              bg-orange-500
              hover:bg-orange-400
              transition
              text-xl
              font-bold
              "
            >
              Start Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
