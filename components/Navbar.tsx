"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="
      fixed
      top-3
      left-1/2
      -translate-x-1/2
      w-[95%]
      max-w-7xl
      z-50
      rounded-3xl
      border
      border-white/10
      bg-black/40
      backdrop-blur-2xl
      "
    >
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            width={50}
            height={50}
            alt="Devarc"
            className="rounded-xl"
          />
          <span className="text-2xl font-bold tracking-wider">
            DEVARC
          </span>
        </div>

        <div className="hidden md:flex gap-8">
          <a href="#services">Services</a>
          <a href="#why-devarc">Why Devarc</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="
            hidden md:block
            px-5 py-3
            rounded-xl
            bg-orange-500
            hover:bg-orange-400
            transition
            "
          >
            Start Project
          </button>
          <MobileMenu />
        </div>

      </div>
    </motion.nav>
  );
}
