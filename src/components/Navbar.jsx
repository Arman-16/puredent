import { useState } from "react";
import { motion } from "framer-motion";
import Hamburger from "./Hamburger";
import MobileDrawer from "./MobileDrawer";

function NavLink({ text }) {
  return (
    <motion.a
      href="#"
      className="relative font-medium text-gray-800"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      {text}
      <motion.span
        variants={{
          rest: { width: 0 },
          hover: { width: "100%" },
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="
          absolute left-0 -bottom-1
          h-[2px] bg-teal-600
        "
      />
    </motion.a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="
          fixed top-4 left-1/2 -translate-x-1/2
          w-[95%] max-w-6xl
          backdrop-blur-xl bg-white/70
          border border-white/40
          shadow-lg
          rounded-2xl
          z-50
        "
      >
        <div className="flex items-center justify-between px-6 py-1">

          <div className="text-xl font-bold text-teal-700">
            PureDent
          </div>

           {/* Links */}
        <div className="hidden md:flex gap-8">
          <NavLink text="Home" />
          <NavLink text="Services" />
          <NavLink text="Doctors" />
          <NavLink text="Contact" />
        </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <button
              className="
                hidden md:block
                px-6 py-1 rounded-xl
                bg-teal-600 text-white font-semibold
                shadow-md hover:shadow-xl
                transition cursor-pointer
              "
            >
              Book Visit
            </button>

            <Hamburger
              isOpen={open}
              toggle={() => setOpen(!open)}
            />
          </div>
        </div>
      </motion.nav>

      <MobileDrawer
        isOpen={open}
        close={() => setOpen(false)}
      />
    </>
  );
}
