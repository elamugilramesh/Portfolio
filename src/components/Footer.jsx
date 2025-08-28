import { FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="px-4 pt-8 pb-6 mt-24 border-t shadow-xl border-white/20 bg-gradient-to-t from-sky-100/40 via-fuchsia-50/30 to-white/20 backdrop-blur-lg"
    >
      <div className="flex flex-col items-center max-w-4xl mx-auto">
        {/* Social Icons */}
        <div className="flex mb-4 space-x-8">
          <motion.a
            whileHover={{
              scale: 1.2,
              color: "#0a66c2",
              textShadow: "0 0 15px #0ea5e9",
            }}
            href="https://www.linkedin.com/in/elamugil-mugil-951482336/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl transition-colors duration-300 text-sky-600"
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            whileHover={{
              scale: 1.2,
              color: "#181717",
              textShadow: "0 0 15px #8b5cf6",
            }}
            href="https://github.com/elamugilramesh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl transition-colors duration-300 text-violet-600"
          >
            <FaGithub />
          </motion.a>
        </div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-2 text-sm font-medium text-center text-transparent bg-gradient-to-r from-sky-500 via-fuchsia-500 to-violet-600 bg-clip-text"
        >
          © {new Date().getFullYear()} Ela Mugil • Built with React, Tailwind & MUI
        </motion.div>
      </div>
    </motion.footer>
  );
}
