const steps = [
  "Discovery",
  "Planning",
  "Design",
  "Development",
  "Security Testing",
  "Deployment",
  "Maintenance"
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-32 relative z-10"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center mb-20">
          Our Process
        </h2>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={step}
              className="
              skeuo
              rounded-3xl
              p-8
              flex
              items-center
              gap-6
              hover:border-orange-500/30
              border border-transparent
              transition-all
              duration-300
              "
            >
              <div
                className="
                w-14
                h-14
                rounded-full
                bg-orange-500
                flex
                items-center
                justify-center
                font-bold
                text-xl
                shrink-0
                "
              >
                {index + 1}
              </div>

              <h3 className="text-2xl font-bold">
                {step}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
