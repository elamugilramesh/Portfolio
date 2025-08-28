import React from "react";
import { motion } from "framer-motion";
import WorkIcon from "@mui/icons-material/Work";
import DownloadIcon from "@mui/icons-material/Download";
import CodeIcon from "@mui/icons-material/Code";
import SecurityIcon from "@mui/icons-material/Security";
import LanIcon from "@mui/icons-material/Lan";
import SmartToyIcon from "@mui/icons-material/SmartToy";

// A simple background component to add visual flair
function StarsBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 60% 30%, #c7d2fe 2%, transparent 80%), radial-gradient(circle at 70% 80%, #ddd6fe 1.5%, transparent 70%)",
      }}
    />
  );
}

// Define a new, more descriptive set of skill tags
const skillTags = [
  { icon: <CodeIcon fontSize="large" />, label: "Frontend Dev", color: "text-purple-600" },
  { icon: <SecurityIcon fontSize="large" />, label: "Cybersecurity", color: "text-sky-600" },
  { icon: <LanIcon fontSize="large" />, label: "Networking", color: "text-amber-600" },
  { icon: <SmartToyIcon fontSize="large" />, label: "AI/ML", color: "text-indigo-600" },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 10,
    },
  },
};

export default function Home() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center min-h-screen px-5 py-16 overflow-hidden font-sans select-none md:py-28 bg-gradient-to-br from-blue-100 via-indigo-50 to-white"
    >
      {/* Background */}
      <StarsBackground />

      <motion.div
        className="z-10 flex flex-col items-center w-full max-w-4xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        {/* Profile Image */}
        <motion.div
          variants={itemVariants}
          className="relative flex items-center justify-center mt-6 mb-10 bg-white rounded-full shadow-2xl cursor-pointer sm:mb-12 w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 ring-4 sm:ring-6 md:ring-8 ring-purple-200 group sm:mt-0"
          whileHover={{
            scale: 1.07,
            rotate: 2,
            boxShadow: "0 0 55px rgba(139, 92, 246, 0.8)",
            filter: "brightness(1.15) saturate(1.2)",
          }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <img
            src="/profile.jpg"
            alt="Ela Mugil"
            className="z-10 object-cover w-full h-full rounded-full"
            draggable={false}
          />
          <motion.span
            className="absolute z-20 flex items-center justify-center p-2 -translate-x-1/2 bg-white border-2 border-purple-300 rounded-full shadow-lg sm:p-3 -bottom-6 left-1/2"
            whileHover={{ scale: 1.2, rotate: 10, boxShadow: "0 8px 45px #7c3aedbb" }}
            transition={{ type: "spring", stiffness: 250, damping: 12 }}
          >
            <WorkIcon fontSize="small" className="text-purple-600 sm:text-base" />
          </motion.span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="mb-4 font-serif text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg"
        >
          Ela Mugil S
        </motion.h1>

        {/* Subtitle tags */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-8 text-base font-semibold sm:gap-4 sm:text-xl md:text-2xl"
          variants={containerVariants}
        >
          <motion.span
            variants={itemVariants}
            className="px-4 py-2 font-bold text-purple-700 bg-purple-100 shadow-md rounded-2xl"
          >
            Software Analyst
          </motion.span>
          <span className="self-center text-lg text-purple-300 sm:text-xl">&bull;</span>
          <motion.span
            variants={itemVariants}
            className="px-4 py-2 font-bold text-indigo-700 bg-indigo-100 shadow-md rounded-2xl"
          >
            Creative Technologist
          </motion.span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-sm mb-10 text-sm font-medium leading-relaxed text-center text-gray-700 sm:max-w-xl sm:text-base md:text-lg"
        >
          Turning <span className="font-bold text-purple-600">bright ideas</span> into{" "}
          <span className="font-bold text-indigo-600">interactive</span> and optimized software
          solutions with a focus on seamless user experiences.
        </motion.p>

        {/* Resume button */}
        <motion.a
          variants={itemVariants}
          href="/ElaMugil-Resume.pdf"
          className="relative inline-flex items-center gap-3 px-10 py-3 mb-14 rounded-full
                     bg-gradient-to-br from-purple-500 to-indigo-500 text-white font-bold
                     shadow-xl border-b-4 border-purple-700 overflow-hidden
                     focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all duration-300 ease-out
                     before:absolute before:inset-0 before:w-full before:h-full before:bg-[length:200%_auto] before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.4)_50%,transparent_100%)]
                     hover:before:animate-shimmer text-sm sm:text-base"
          whileHover={{
            scale: 1.07,
            boxShadow: "0 0 50px rgba(124, 58, 237, 0.7)",
            y: -2,
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 270, damping: 13 }}
        >
          <DownloadIcon className="text-lg sm:text-xl" />
          <span className="z-10">Download Resume</span>
        </motion.a>

        {/* Keyframes for shimmer */}
        <style>
          {`
            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
            .hover\\:before\\:animate-shimmer:hover::before {
              animation: shimmer 1.5s ease-in-out infinite;
            }
          `}
        </style>

        {/* Skill icons */}
        <motion.div
          className="grid justify-center w-full max-w-2xl grid-cols-2 gap-8 sm:gap-12 sm:grid-cols-4"
          variants={containerVariants}
        >
          {skillTags.map(({ icon, label, color }) => (
            <motion.div
              key={label}
              variants={itemVariants}
              whileHover={{ scale: 1.15, rotate: [0, -7, 7, -3, 3, 0] }}
              whileTap={{ scale: 0.95 }}
              transition={{
                rotate: { duration: 0.6 },
                scale: { type: "spring", stiffness: 320, damping: 14 },
              }}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div
                className={`p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-white shadow-lg border-2 border-gray-200 ${color} group-hover:shadow-2xl transition-all duration-300`}
              >
                {icon}
              </div>
              <span className="text-sm font-semibold text-gray-800 transition-colors duration-200 sm:text-lg group-hover:text-purple-600">
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="mt-10 font-serif text-sm italic tracking-wide sm:mt-12 sm:text-base text-purple-900/75"
        >
          “Innovating at the intersection of technology and human creativity.”
        </motion.p>
      </motion.div>
    </section>
  );
}
