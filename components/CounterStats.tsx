"use client";

import CountUp from "react-countup";

export default function CounterStats() {
  return (
    <section className="py-24 relative z-10">

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-3
        gap-8
        "
      >

        <div className="skeuo p-8 rounded-3xl text-center">
          <h3 className="text-5xl font-black text-orange-400">
            <CountUp
              end={99}
              duration={4}
              enableScrollSpy
              scrollSpyOnce
            />
            %
          </h3>
          <p className="text-gray-300 mt-2">Security Score</p>
        </div>

        <div className="skeuo p-8 rounded-3xl text-center">
          <h3 className="text-5xl font-black text-orange-400">
            <CountUp
              end={24}
              duration={4}
              enableScrollSpy
              scrollSpyOnce
            />
            /7
          </h3>
          <p className="text-gray-300 mt-2">Support Availability</p>
        </div>

        <div className="skeuo p-8 rounded-3xl text-center">
          <h3 className="text-5xl font-black text-orange-400">
            <CountUp
              end={100}
              duration={4}
              enableScrollSpy
              scrollSpyOnce
            />
            +
          </h3>
          <p className="text-gray-300 mt-2">Custom Features</p>
        </div>

      </div>

    </section>
  );
}
