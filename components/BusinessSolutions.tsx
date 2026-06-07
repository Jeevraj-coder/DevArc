"use client";

import {
  Smartphone,
  School,
  Globe,
  Database,
  LayoutDashboard,
  Building
} from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Custom Mobile Apps",
    desc: "Android, iOS and Flutter applications built according to your requirements."
  },
  {
    icon: School,
    title: "School Management Systems",
    desc: "Attendance, fees, results, parent portal and administration."
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboards",
    desc: "Powerful management panels and reporting systems."
  },
  {
    icon: Database,
    title: "ERP Solutions",
    desc: "Inventory, HR, finance and business operations."
  },
  {
    icon: Globe,
    title: "Websites & Landing Pages",
    desc: "Corporate websites, startup platforms and modern web experiences."
  },
  {
    icon: Building,
    title: "Custom Business Software",
    desc: "Software engineered around your business workflow."
  }
];

export default function BusinessSolutions() {
  return (
    <section
      id="services"
      className="py-32 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-6xl font-black mb-6">
          Solutions We Build
        </h2>

        <p className="text-center text-gray-400 mb-20 text-lg">
          Every business is different.
          Every solution we build is custom.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="
              skeuo
              rounded-3xl
              p-10
              hover:-translate-y-2
              transition-transform
              duration-300
              hover:border-orange-500/30
              border border-transparent
              "
            >
              <service.icon
                size={50}
                className="text-orange-400 mb-6"
              />

              <h3 className="text-2xl font-bold">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-400">
                {service.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
