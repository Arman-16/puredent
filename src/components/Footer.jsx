import { Instagram, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black text-gray-300 overflow-hidden">
      
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.15),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid gap-14 md:grid-cols-4">

        {/* Brand */}
        <div>
          <h3 className="text-white font-bold text-2xl tracking-wide mb-4">
            PureDent
          </h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Premium dental & healthcare services focused on comfort,
            innovation, and long-term wellness.
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-6">
            {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-teal-500 hover:text-white transition"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="hover:text-white transition cursor-pointer">About Us</li>
            <li className="hover:text-white transition cursor-pointer">Doctors</li>
            <li className="hover:text-white transition cursor-pointer">Appointments</li>
            <li className="hover:text-white transition cursor-pointer">Blog</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="hover:text-white transition cursor-pointer">Careers</li>
            <li className="hover:text-white transition cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white transition cursor-pointer">Terms of Service</li>
            <li className="hover:text-white transition cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
          <p className="text-sm text-gray-400 mb-4">
            Get health tips & clinic updates directly in your inbox.
          </p>

          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-500"
            />
            <button className="absolute right-1 top-1 bottom-1 px-5 rounded-lg bg-teal-500 text-white text-sm font-medium hover:bg-teal-600 transition">
              Subscribe
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Puredent. All rights reserved.
      </div>
    </footer>
  );
}
