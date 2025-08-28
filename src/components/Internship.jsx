import React from "react";
import { motion } from "framer-motion";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";

export default function Internship() {
  const internshipDetails = [
    {
      position: 'Content Writing Intern',
      company: 'AllSec Technology',
      duration: '15 days',
      description:
        `Gained practical exposure to content strategy and creation in a technology-focused environment. Assisted in drafting and editing technical articles and documentation to support software projects and marketing materials.`,
      keyLearnings: [
        'Professional content writing for technology sector',
        'Adapting complex technical concepts for broader audiences',
        'Collaborative teamwork and deadline management',
        'Basic understanding of SEO essentials',
      ],
    },
  ];

  // Animation variants for the main container
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1, y: 0,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 14,
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  // Animation variants for child elements
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Variants for staggered list items
  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.section
      id="internship"
      className="relative max-w-4xl mx-auto px-6 py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-indigo-50 to-white -z-10"></div>
      
      <motion.div
        className="flex flex-col items-center mb-12"
        variants={itemVariants}
      >
        <motion.span
          className="p-4 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-400 shadow-lg flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <WorkOutlineIcon className="text-white w-10 h-10" />
        </motion.span>
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold mt-4 text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-purple-700 drop-shadow-md"
          variants={itemVariants}
        >
          Internship
        </motion.h2>
      </motion.div>

      {internshipDetails.map(
        ({ position, company, duration, description, keyLearnings }, idx) => (
          <motion.article
            key={idx}
            className="space-y-6 glass-bg rounded-3xl p-8 shadow-2xl"
            variants={containerVariants}
          >
            <motion.div
              className="flex flex-wrap justify-center md:justify-start gap-4 items-baseline"
              variants={itemVariants}
            >
              <span className="inline-block px-5 py-2 rounded-full bg-gradient-to-tl from-indigo-400 to-fuchsia-400 text-white font-semibold text-lg shadow-md">
                {position}
              </span>
              <span className="text-xl font-bold text-gray-800">
                @{company}
              </span>
              <span className="ml-2 px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 font-medium text-sm">
                {duration}
              </span>
            </motion.div>
            
            <motion.p
              className="text-lg text-gray-700 leading-relaxed pl-4 border-l-4 border-indigo-300"
              variants={itemVariants}
            >
              {description}
            </motion.p>
            
            <motion.ul
              className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-4"
              variants={containerVariants}
            >
              {keyLearnings.map((point, i) => (
                <motion.li
                  key={i}
                  className="flex items-center gap-3 px-5 py-3 rounded-xl shadow-sm text-gray-800 transition-all duration-300
                             bg-gray-50 hover:bg-gray-100"
                  variants={listItemVariants}
                  custom={i}
                  whileHover={{ scale: 1.03, x: 5, boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}
                >
                  <span className="inline-block w-3 h-3 bg-gradient-to-tr from-purple-400 to-sky-400 rounded-full"></span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.article>
        )
      )}
      <style jsx>{`
        .glass-bg {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px) saturate(150%);
          -webkit-backdrop-filter: blur(12px) saturate(150%);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </motion.section>
  );
}
