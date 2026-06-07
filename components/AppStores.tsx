"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AppStores() {
  return (
    <section className="py-32 relative z-10 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        <h2 className="text-center text-5xl md:text-6xl font-black mb-6">
          Deploy To Millions
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-20 text-lg md:text-xl">
          We don't just build applications.
          We take them live on Android and iOS.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Google Play Store Card */}
          <div className="skeuo-module rounded-3xl p-10 hover:border-orange-500/20 border border-transparent transition-all duration-300 flex flex-col justify-between group">
            <div>
              <span className="text-xs font-bold text-orange-400 tracking-[3px] uppercase mb-4 block">
                PLAY STORE
              </span>
              
              <div className="h-20 flex items-center mb-8">
                <Image
                  src="/playstore.png"
                  alt="Google Play"
                  width={80}
                  height={80}
                  className="object-contain rounded-2xl"
                />
              </div>

              <h3 className="text-3xl font-extrabold text-white mb-6">
                Android Development
              </h3>

              <ul className="space-y-3 text-gray-400 text-base md:text-lg mb-8">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-450" />
                  Native & Cross-Platform Engineering
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-450" />
                  Play Store Console Publishing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-450" />
                  App Vitals & Asset Optimization
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white font-bold hover:text-orange-400 transition group/btn"
            >
              Learn More
              <ArrowRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Apple App Store Card */}
          <div className="skeuo-module rounded-3xl p-10 hover:border-orange-500/20 border border-transparent transition-all duration-300 flex flex-col justify-between group">
            <div>
              <span className="text-xs font-bold text-orange-400 tracking-[3px] uppercase mb-4 block">
                APP STORE
              </span>
              
              <div className="h-20 flex items-center mb-8">
                <Image
                  src="/appstore.png"
                  alt="App Store"
                  width={80}
                  height={80}
                  className="object-contain rounded-2xl"
                />
              </div>

              <h3 className="text-3xl font-extrabold text-white mb-6">
                iOS Development
              </h3>

              <ul className="space-y-3 text-gray-400 text-base md:text-lg mb-8">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-450" />
                  Swift & Flutter App Engineering
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-450" />
                  App Store Connect Deployment
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-450" />
                  App Review Guidelines Optimization
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white font-bold hover:text-orange-400 transition group/btn"
            >
              Learn More
              <ArrowRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
