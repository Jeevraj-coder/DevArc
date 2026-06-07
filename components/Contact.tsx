"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const sendEmail = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        e.currentTarget,
        "YOUR_PUBLIC_KEY"
      );

      alert("Project request sent.");
      e.currentTarget.reset();
    } catch {
      alert("Failed to send.");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="py-32 relative z-10"
    >
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center mb-16">
          Initiate Project
        </h2>

        <form
          onSubmit={sendEmail}
          className="
          skeuo
          rounded-3xl
          p-10
          space-y-6
          "
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="name"
              placeholder="Full Name"
              required
              className="w-full bg-black/20 p-4 rounded-xl border border-white/10 focus:border-orange-500 outline-none text-white transition-all"
            />

            <input
              name="email"
              placeholder="Email"
              type="email"
              required
              className="w-full bg-black/20 p-4 rounded-xl border border-white/10 focus:border-orange-500 outline-none text-white transition-all"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="company"
              placeholder="Company"
              className="w-full bg-black/20 p-4 rounded-xl border border-white/10 focus:border-orange-500 outline-none text-white transition-all"
            />

            <input
              name="budget"
              placeholder="Budget"
              className="w-full bg-black/20 p-4 rounded-xl border border-white/10 focus:border-orange-500 outline-none text-white transition-all"
            />
          </div>

          <textarea
            name="message"
            rows={6}
            placeholder="Describe your project"
            className="w-full bg-black/20 p-4 rounded-xl border border-white/10 focus:border-orange-500 outline-none text-white transition-all resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="
            bg-orange-500
            hover:bg-orange-400
            disabled:bg-orange-700
            transition-colors
            px-8
            py-4
            rounded-xl
            font-bold
            gold-glow
            "
          >
            {loading
              ? "Sending..."
              : "INITIATE PROJECT"}
          </button>
        </form>

      </div>
    </section>
  );
}
