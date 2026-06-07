const tech = [
  "Flutter",
  "Next.js",
  "React",
  "Node.js",
  "Firebase",
  "PostgreSQL",
  "AWS",
  "Docker"
];

export default function TechStack() {
  return (
    <section className="py-32 relative z-10">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center mb-16">
          Technology Stack
        </h2>

        <div
          className="
          flex
          flex-wrap
          justify-center
          gap-6
          "
        >
          {tech.map((item) => (
            <div
              key={item}
              className="
              skeuo
              px-8
              py-5
              rounded-2xl
              hover:border-orange-500/35
              border border-transparent
              transition-all
              duration-350
              "
            >
              {item}
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
