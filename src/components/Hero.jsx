import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-teal-100">
      
      {/* Ambient gradient blobs */}
      <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-teal-300/30 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] bg-purple-300/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">

        {/* Glass Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
            inline-flex items-center gap-2
            px-6 py-2 mb-6
            rounded-full
            backdrop-blur-xl bg-white/40
            border border-white/50
            shadow-lg
            text-sm font-medium text-teal-700
          "
        >
          🦷 Trusted Dental Experts • Since 2014
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="
            text-4xl sm:text-5xl md:text-6xl
            font-extrabold tracking-tight
            text-gray-900
            leading-tight
          "
        >
          We Support

          <span className="block bg-gradient-to-r from-teal-600 to-purple-500 bg-clip-text text-transparent">
           Your Smile For Life
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="
            max-w-2xl mx-auto mt-6
            text-gray-600 text-base sm:text-lg
          "
        >
          Experience world-class dental care with advanced technology, 
          compassionate professionals, and results you can trust.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4 "
        >
          <button className="
            px-8 py-4 rounded-xl
            bg-teal-600 text-white font-semibold
            shadow-lg hover:shadow-xl
            hover:bg-teal-700 transition cursor-pointer
          ">
            Take an Appointment
          </button>

          <button className="
            px-8 py-4 rounded-xl
            border border-teal-600 text-teal-600 font-semibold
            backdrop-blur-md bg-white/60
            hover:bg-white transition cursor-pointer
          ">
            Learn More
          </button>
        </motion.div>

       

      </div>
    </section>
  );
}
