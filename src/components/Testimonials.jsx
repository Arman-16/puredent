import { motion, useMotionValue } from "framer-motion";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Sohail Williams",
    role: "Back-end Developer",
    text: "Life-changing insight! This healthcare platform empowered me to make informed decisions with confidence.",
  },
  {
    name: "Anees Khan",
    role: "Architect",
    text: "Practical advice, modern design, and trustworthy content. I genuinely felt cared for.",
  },
  {
    name: "Meera Patel",
    role: "Product Manager",
    text: "Professional experience from start to finish. The clarity and support were outstanding.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const x = useMotionValue(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-teal-50/50 to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-teal-600 font-semibold tracking-widest uppercase text-sm">
            Testimonials
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-gray-600">
            Real stories from people who trusted our care.
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            className="flex cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -300, right: 300 }}
            style={{ x }}
            onDragEnd={(e, info) => {
              if (info.offset.x < -80) {
                setIndex((prev) => (prev + 1) % testimonials.length);
              } else if (info.offset.x > 80) {
                setIndex((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                );
              }
            }}
          >
            {testimonials.map((item, i) => (
              <TestimonialCard
                key={i}
                {...item}
                active={i === index}
              />
            ))}
          </motion.div>

          {/* Dots */}
          <div className="mt-10 flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full transition ${
                  index === i
                    ? "bg-teal-600 scale-125"
                    : "bg-teal-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ name, role, text, active }) {
  return (
    <motion.div
      animate={{
        scale: active ? 1 : 0.92,
        opacity: active ? 1 : 0.6,
      }}
      transition={{ duration: 0.4 }}
      className="
        min-w-full sm:min-w-[80%] md:min-w-[70%]
        mx-auto
        px-8 py-10
        rounded-2xl
        bg-white/70 backdrop-blur-xl
        border border-white/40
        shadow-md
      "
    >
      <Quote className="text-teal-600 mb-6" size={36} />

      <p className="text-gray-700 text-lg leading-relaxed">
        “{text}”
      </p>

      <div className="mt-8">
        <h4 className="font-semibold text-gray-900">{name}</h4>
        <p className="text-sm text-teal-600">{role}</p>
      </div>
    </motion.div>
  );
}
