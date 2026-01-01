import { useEffect, useRef, useState } from "react";

export default function Clinics() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShow(true),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
  }, []);

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">

        {/* Clinics Info */}
        <div
          className={`backdrop-blur-xl bg-white/70 border border-white/30 rounded-3xl p-10 shadow-2xl transition-all duration-700
          ${show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <p className="text-teal-500 font-semibold tracking-wider mb-2">
            OUR LOCATIONS
          </p>

          <h2 className="text-4xl font-bold mb-8">
            Visit Our Clinics
          </h2>

          <ul className="space-y-6 text-gray-600">
            {[
              "123 Health Street, Vitality Plaza",
              "456 Wellness Avenue, Pulse Heights",
              "789 Care Lane, Life Square",
            ].map((address, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-teal-500/10 text-teal-600 flex items-center justify-center font-semibold">
                  📍
                </span>
                <span>{address}</span>
              </li>
            ))}
          </ul>

          <button className="mt-10 px-8 py-3 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition shadow-lg">
            Get Directions
          </button>
        </div>

        {/* Map */}
        <div
          className={`relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700
          ${show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
        >
          <iframe
            title="Clinic Locations"
            src="https://maps.google.com/maps?q=los%20angeles&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[380px]"
            loading="lazy"
          />

          {/* Glass Overlay Label */}
          <div className="absolute bottom-5 left-5 backdrop-blur-lg bg-white/70 border border-white/30 px-5 py-3 rounded-xl shadow-lg">
            <p className="text-sm font-semibold text-gray-800">
              Multiple Clinics • Easy Access
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
