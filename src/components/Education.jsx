import React from "react";
import { motion } from "framer-motion";
import SchoolIcon from "@mui/icons-material/School";

export default function Education() {
  const education = [
    { degree: "Master of Computer Applications", place: "Kongu Engineering College", detail: "Pursuing" },
    { degree: "Bachelor of Computer Science", place: "KSR College of Arts and Science", detail: "CGPA: 7.4" },
    { degree: "12th Standard", place: "Kamarajar Matriculation Higher Secondary School", detail: "74.67%" },
    { degree: "10th Standard", place: "Namakkal Kongu Matriculation Higher Secondary School", detail: "61.66%" }
  ];

  // Variants for staggered entrance of cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
        damping: 15,
      },
    },
  };

  return (
    <motion.section
      id="education"
      className="py-24 px-4 max-w-5xl mx-auto"
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
      viewport={{ once: true }}
    >
      <div className="text-center mb-12">
        <span className="inline-flex items-center px-6 py-2 rounded-full bg-gradient-to-r from-sky-300 via-purple-100 to-indigo-100 shadow text-indigo-900 font-semibold text-lg not-italic tracking-wide">
          <SchoolIcon className="mr-2 text-purple-500" />
          Education
        </span>
        <h2 className="text-5xl font-bold mt-5 mb-2 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-700 drop-shadow-sm">
          My Academic History
        </h2>
        <p className="text-indigo-700 mb-2 italic">
          Lifelong learning through every journey and achievement.
        </p>
      </div>
      <motion.div 
        className="grid gap-8 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {education.map((ed, idx) => (
          <motion.div
            key={idx}
            className="p-7 rounded-2xl bg-white/70 backdrop-blur-lg border border-gray-200 shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
            variants={itemVariants}
          >
            <h3 className="text-2xl font-bold text-indigo-700 mb-2">{ed.degree}</h3>
            <div className="mb-1 text-sky-900 text-lg">{ed.place}</div>
            <div className="text-fuchsia-800 font-bold text-lg mb-2">{ed.detail}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
