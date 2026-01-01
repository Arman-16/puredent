export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Glass Panel */}
        <div className="backdrop-blur-xl bg-white/70 border border-white/30 rounded-3xl p-10 shadow-2xl">
          <p className="text-teal-500 font-semibold tracking-wider">WHY CHOOSE US</p>

          <h2 className="text-4xl font-bold mt-3 mb-8">
            Trusted Healthcare Partner
          </h2>

          <ul className="space-y-5 text-gray-600">
            {[
              "Safety-first medical standards",
              "Flexible & personalized treatment",
              "Advanced diagnostic technology",
              "Transparent pricing",
              "Highly experienced staff",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-sm">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <button className="mt-10 px-8 py-3 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition shadow-lg">
            Book Appointment
          </button>
        </div>

        {/* Right Stat Card */}
        <div className="grid grid-cols-2 gap-6">
          {[
            { value: "10+", label: "Years Experience" },
            { value: "5k+", label: "Happy Patients" },
            { value: "24/7", label: "Support" },
            { value: "100%", label: "Trusted Care" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-xl text-center">
              <h3 className="text-3xl font-bold text-teal-500">{s.value}</h3>
              <p className="text-gray-500 text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
