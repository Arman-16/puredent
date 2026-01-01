import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/* Count-up hook (smooth & controlled) */
function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [target, duration]);

  return count;
}

const stats = [
  { value: 10, suffix: "M+", label: "Happy Customers" },
  { value: 4, suffix: "M+", label: "Monthly Visitors" },
  { value: 120, suffix: "+", label: "Countries Worldwide" },
  { value: 4.9, suffix: "★", label: "Trust Pilot Rating" },
];

export default function Stats() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-teal-100" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ value, suffix, label }) {
  const count = useCountUp(value);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="
        group relative
        rounded-2xl
        bg-white/70 backdrop-blur-xl
        border border-white/40
        shadow-md hover:shadow-xl
        transition-all
        px-6 py-10
        text-center
      "
    >
      {/* Hover glow */}
      <div
        className="
          absolute inset-0 rounded-2xl
          bg-teal-400/10 opacity-0
          group-hover:opacity-100
          transition
          -z-10
        "
      />

      <h3 className="text-4xl md:text-5xl font-bold text-teal-700 tracking-tight">
        {count}
        <span className="text-teal-500">{suffix}</span>
      </h3>

      <p className="mt-3 text-sm md:text-base text-gray-600 font-medium">
        {label}
      </p>
    </motion.div>
  );
}
