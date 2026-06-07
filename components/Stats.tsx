export default function Stats() {
  return (
    <section className="py-24">

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-4
        gap-8
        "
      >

        <div className="skeuo rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-black text-orange-400">
            99.9%
          </h3>
          <p>System Reliability</p>
        </div>

        <div className="skeuo rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-black text-orange-400">
            24/7
          </h3>
          <p>Support</p>
        </div>

        <div className="skeuo rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-black text-orange-400">
            100%
          </h3>
          <p>Custom Built</p>
        </div>

        <div className="skeuo rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-black text-orange-400">
            Secure
          </h3>
          <p>Infrastructure</p>
        </div>

      </div>

    </section>
  );
}
