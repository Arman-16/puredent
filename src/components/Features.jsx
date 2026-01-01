import { motion } from "framer-motion";
import {
  Clock,
  UserCheck,
  AlertCircle,
  Activity,
} from "lucide-react";

const features = [
  {
    title: "24/7 Service",
    desc: "Round-the-clock medical assistance whenever you need it.",
    icon: Clock,
  },
  {
    title: "Qualified Doctors",
    desc: "Experienced and certified healthcare professionals.",
    icon: UserCheck,
  },
  {
    title: "Emergency Care",
    desc: "Immediate response with fully equipped emergency units.",
    icon: AlertCircle,
  },
  {
    title: "Modern Operation Theater",
    desc: "Advanced surgical technology ensuring precision and safety.",
    icon: Activity,
  },
];

export default function Features() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal-50/40 to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm">
           Care You Can Rely On
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            Exceptional Care, <br className="hidden sm:block" /> Trusted Results
          </h2>
          <p className="mt-4 text-gray-600">
            We combine expert professionals, modern technology, and patient-first care.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((item, i) => (
            <FeatureCard key={i} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ title, desc, icon: Icon }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="
        group relative
        rounded-2xl
        bg-white/70 backdrop-blur-xl
        border border-white/40
        shadow-md hover:shadow-xl
        px-8 py-10
        transition-all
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

      {/* Icon */}
      <div
        className="
          w-12 h-12 flex items-center justify-center
          rounded-xl
          bg-teal-600/10 text-teal-600
          mb-6
        "
      >
        <Icon size={24} strokeWidth={2} />
      </div>

      {/* Text */}
      <h3 className="text-lg font-semibold text-gray-900">
        {title}
      </h3>
      <p className="mt-3 text-gray-600 text-sm leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
}
