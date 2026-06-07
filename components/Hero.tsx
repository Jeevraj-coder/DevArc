"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-[#080808] py-20 lg:py-0">
      {/* Background ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] lg:w-[600px] lg:h-[600px] bg-orange-500/10 blur-[100px] lg:blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-yellow-500/10 blur-[100px] lg:blur-[180px]" />
      </div>

      {/* Grid asymmetry: lg:grid-cols-[1.15fr_0.85fr] breaking the standard template grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center relative z-10 w-full pt-28 lg:pt-24 pb-8 lg:pb-0">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
            inline-flex
            items-center
            px-5
            py-2.5
            rounded-full
            border
            border-white/10
            bg-white/5
            mb-6
            text-sm
            font-semibold
            text-gray-300
            "
          >
            Custom Software Engineering
          </motion.div>

          <h1
            className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            font-black
            leading-[1.1]
            lg:leading-[1]
            tracking-tight
            "
          >
            Your Vision.
            <br />
            Our Engineering.
            <br />
            <span className="text-orange-400">
              One Powerful Product.
            </span>
          </h1>

          <p
            className="
            mt-6
            text-lg
            md:text-xl
            text-gray-400
            max-w-xl
            leading-relaxed
            "
          >
            Mobile applications, school management systems,
            ERP software, admin dashboards, websites and
            business solutions engineered specifically
            for your requirements.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <MagneticButton>
              Start Project
            </MagneticButton>

            <button
              className="
              px-8
              py-4
              rounded-2xl
              border
              border-white/10
              bg-white/5
              hover:bg-white/10
              transition
              font-bold
              "
            >
              Explore Services
            </button>
          </div>
        </div>

        <div className="relative w-full flex items-center justify-center mt-12 lg:mt-0">
          
          {/* Mobile Grid representation - shown only on small/medium devices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:hidden">
            <div className="skeuo rounded-2xl p-5 flex items-center gap-4 hover:border-orange-500/20 border border-transparent transition duration-300">
              <span className="text-3xl">📱</span>
              <div>
                <h4 className="font-bold text-white text-base">Custom Mobile Apps</h4>
                <p className="text-xs text-gray-400 mt-0.5">iOS & Android solutions</p>
              </div>
            </div>

            <div className="skeuo rounded-2xl p-5 flex items-center gap-4 hover:border-orange-500/20 border border-transparent transition duration-300">
              <span className="text-3xl">🏫</span>
              <div>
                <h4 className="font-bold text-white text-base">School ERP</h4>
                <p className="text-xs text-gray-400 mt-0.5">Full school administration</p>
              </div>
            </div>

            <div className="skeuo rounded-2xl p-5 flex items-center gap-4 hover:border-orange-500/20 border border-transparent transition duration-300">
              <span className="text-3xl">🌐</span>
              <div>
                <h4 className="font-bold text-white text-base">Websites</h4>
                <p className="text-xs text-gray-400 mt-0.5">Corporate & landing pages</p>
              </div>
            </div>

            <div className="skeuo rounded-2xl p-5 flex items-center gap-4 hover:border-orange-500/20 border border-transparent transition duration-300">
              <span className="text-3xl">📊</span>
              <div>
                <h4 className="font-bold text-white text-base">Admin Dashboards</h4>
                <p className="text-xs text-gray-400 mt-0.5">Management & analytics</p>
              </div>
            </div>

            <div className="skeuo rounded-2xl p-5 flex items-center gap-4 hover:border-orange-500/20 border border-transparent transition duration-300">
              <span className="text-3xl">☁</span>
              <div>
                <h4 className="font-bold text-white text-base">Cloud Systems</h4>
                <p className="text-xs text-gray-400 mt-0.5">Secure web architecture</p>
              </div>
            </div>

            <div className="skeuo rounded-2xl p-5 flex items-center gap-4 hover:border-orange-500/20 border border-transparent transition duration-300">
              <span className="text-3xl">⚙</span>
              <div>
                <h4 className="font-bold text-white text-base">ERP Software</h4>
                <p className="text-xs text-gray-400 mt-0.5">Bespoke operations tools</p>
              </div>
            </div>
          </div>

          {/* Desktop Interactive Orbit representation - shown only on large screens */}
          <div className="hidden lg:block w-full h-[650px] relative">
            
            {/* SVG Connecting Lines - digital ecosystem lines feeding data to/from center */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="line-grad" x1="50%" y1="50%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#ff7a00" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ff7a00" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Connected paths to the 6 modules */}
              <line x1="50" y1="50" x2="22" y2="15" stroke="url(#line-grad)" strokeWidth="0.3" className="tech-line" />
              <line x1="50" y1="50" x2="80" y2="28" stroke="url(#line-grad)" strokeWidth="0.3" className="tech-line" />
              <line x1="50" y1="50" x2="18" y2="65" stroke="url(#line-grad)" strokeWidth="0.3" className="tech-line" />
              <line x1="50" y1="50" x2="80" y2="85" stroke="url(#line-grad)" strokeWidth="0.3" className="tech-line" />
              <line x1="50" y1="50" x2="18" y2="50" stroke="url(#line-grad)" strokeWidth="0.3" className="tech-line" />
              <line x1="50" y1="50" x2="82" y2="50" stroke="url(#line-grad)" strokeWidth="0.3" className="tech-line" />
            </svg>

            {/* Glowing Center Core background */}
            <div
              className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-64
              h-64
              rounded-full
              bg-gradient-to-br
              from-orange-500
              to-yellow-400
              shadow-[0_0_150px_rgba(255,122,0,.4)]
              opacity-80
              blur-xl
              "
            />

            {/* DEVARC CORE Badge */}
            <div
              className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-52
              h-52
              rounded-full
              bg-black
              border
              border-white/10
              flex
              flex-col
              items-center
              justify-center
              z-10
              shadow-2xl
              "
            >
              <span className="text-3xl font-black tracking-wider text-white">DEVARC</span>
              <span className="text-[9px] tracking-[4.5px] text-orange-400 font-extrabold mt-1 uppercase">CORE ENGINE</span>
              <div className="flex items-center gap-1.5 mt-3 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />
                <span className="text-[7px] text-orange-300 font-bold tracking-wider uppercase">Active</span>
              </div>
            </div>

            {/* Physical Modules orbiting center (skeuo-module with deep shadows) */}
            <motion.div 
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-4 skeuo-module rounded-3xl p-6 cursor-default hover:scale-[1.03] transition-all duration-300 z-20"
            >
              📱 Custom Mobile Apps
            </motion.div>

            <motion.div 
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-32 right-0 skeuo-module rounded-3xl p-6 cursor-default hover:scale-[1.03] transition-all duration-300 z-20"
            >
              🏫 School ERP
            </motion.div>

            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-24 left-0 skeuo-module rounded-3xl p-6 cursor-default hover:scale-[1.03] transition-all duration-300 z-20"
            >
              🌐 Websites
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-12 right-10 skeuo-module rounded-3xl p-6 cursor-default hover:scale-[1.03] transition-all duration-300 z-20"
            >
              📊 Admin Dashboards
            </motion.div>

            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-10 skeuo-module rounded-3xl p-6 cursor-default hover:scale-[1.03] transition-all duration-300 z-20"
            >
              ☁ Cloud Systems
            </motion.div>

            <motion.div 
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 right-10 skeuo-module rounded-3xl p-6 cursor-default hover:scale-[1.03] transition-all duration-300 z-20"
            >
              ⚙ ERP Software
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
