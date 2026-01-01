import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShow(true),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
  }, []);

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

        <div className={`transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-teal-500 font-semibold tracking-wider">WHO WE ARE</p>

          <h2 className="text-4xl font-bold mt-3 leading-tight">
            We Help You Find
            <span className="relative ml-2 inline-block">
              Solutions
              <span className="absolute left-0 bottom-0 h-1 w-full bg-teal-400 scale-x-0 group-hover:scale-x-100 transition origin-left" />
            </span>
          </h2>

          <p className="text-gray-600 mt-6 max-w-xl">
            We deliver personalized healthcare solutions using modern technology,
            expert professionals, and patient-first care models.
          </p>

          <button className="mt-8 px-7 py-3 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition shadow-lg">
            Learn More
          </button>
        </div>

        {/* Glass Card */}
        <div className={`backdrop-blur-xl bg-white/60 border border-white/30 rounded-3xl p-10 shadow-2xl transition-all duration-700 ${show ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <h3 className="text-xl font-semibold mb-3">Looking for Relief?</h3>
          <p className="text-gray-600">
            Safe treatments that reduce pain, improve mobility,
            and restore confidence.
          </p>
        </div>

      </div>
    </section>
  );
}
