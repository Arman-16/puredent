import { motion } from "framer-motion";

export default function Hamburger({ isOpen, toggle }) {
  return (
    <button
      onClick={toggle}
      className="md:hidden relative z-[60] w-10 h-10 flex items-center justify-center"
    >
      <motion.span
        animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        className="absolute w-6 h-[2px] bg-gray-900"
      />
      <motion.span
        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
        className="absolute w-6 h-[2px] bg-gray-900"
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        className="absolute w-6 h-[2px] bg-gray-900"
      />
    </button>
  );
}
