import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";

const team = [
  { name: "Sonia Alam", role: "Radiologist", img: "/doctor.png" },
  { name: "Iqbal John", role: "Pathologist", img: "/doctor.png" },
  { name: "David William", role: "Eye Care Specialist", img: "/doctor.png" },
  { name: "Luca Williams", role: "General Specialist", img: "/doctor.png" },
];

export default function Team() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal-50/50 via-white to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-teal-600 font-semibold tracking-widest uppercase text-sm">
            Our Experts
          </p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            Meet Our Medical Team
          </h2>
          <p className="mt-4 text-gray-600">
            Highly qualified professionals committed to your health and care.
          </p>
        </motion.div>

        {/* Team grid */}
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {team.map((member, i) => (
            <TeamCard key={i} {...member} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TeamCard({ name, role, img }) {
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
        transition-all
        px-8 py-10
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

      {/* Image frame */}
      <div className="relative mx-auto w-32 h-32 mb-6">
        <div
          className="
            absolute inset-0 rounded-full
            bg-gradient-to-br from-teal-400 to-teal-600
            opacity-20 blur-lg
          "
        />
        <img
          src={img}
          alt={name}
          className="
            relative z-10
            w-full h-full rounded-full
            object-cover
            border-4 border-white
          "
        />
      </div>

      {/* Text */}
      <h3 className="text-lg font-semibold text-gray-900">
        {name}
      </h3>
      <p className="mt-1 text-sm text-teal-600 font-medium">
        {role}
      </p>

      {/* Socials (appear on hover) */}
      <div className="mt-5 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
        <a
          href="#"
          className="text-gray-500 hover:text-teal-600 transition"
        >
          <Linkedin size={18} />
        </a>
        <a
          href="#"
          className="text-gray-500 hover:text-teal-600 transition"
        >
          <Twitter size={18} />
        </a>
      </div>
    </motion.div>
  );
}
