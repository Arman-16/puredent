import { motion, AnimatePresence } from "framer-motion";

const links = ["Home", "Services", "Doctors", "Contact"];

export default function MobileDrawer({ isOpen, close }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed inset-0 bg-black/40 backdrop-blur-sm z-40
            "
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="
              fixed top-0 right-0 h-full w-[80%] max-w-sm
              bg-white/80 backdrop-blur-xl
              shadow-2xl z-50
              px-8 py-10
              flex flex-col gap-10
            "
          >
            <div className="text-2xl font-bold text-teal-700">
              PureDent
            </div>

            <nav className="flex flex-col gap-6">
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  onClick={close}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="
                    text-lg font-medium text-gray-800
                    hover:text-teal-600 transition
                  "
                >
                  {link}
                </motion.a>
              ))}
            </nav>

            <button
              className="
                mt-auto py-4 rounded-xl
                bg-teal-600 text-white font-semibold
                shadow-lg hover:shadow-xl
                transition
              "
            >
              Book Appointment
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
