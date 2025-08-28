import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import CodeIcon from '@mui/icons-material/Code';
import VisibilityIcon from '@mui/icons-material/Visibility';

// New animation variants for individual list items for a staggered effect
const listVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: i => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1, // Stagger effect for list items
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  }),
};

// Updated variants for the main section containers
const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 12,
      delayChildren: 0.2,
      staggerChildren: 0.1,
    },
  },
};

const aboutSections = [
  {
    icon: <SchoolIcon className="text-purple-600" />,
    title: "Education",
    points: [
      { text: "Pursuing Master of Computer Applications at Kongu Engineering College." },
      { text: "Completed Bachelor of Computer Science from KSR college of Arts and Science with a CGPA of 7.4." },
      { text: "12th Standard at Kamarajar Matriculation Higher Secondary School with 74.67%." },
      { text: "10th Standard at Namakkal Kongu Matriculation Higher Secondary School with 61.66%." },
    ],
  },
  {
    icon: <CodeIcon className="text-indigo-600" />,
    title: "Skills & Interests",
    points: [
      { text: "Programming Languages: R Program, Flutter." },
      { text: "Areas of Interest: Networking, Cyber Security, Frontend Development (HTML, CSS)." },
      { text: "Strong focus on software system analysis, optimization, and frontend solution crafting." },
    ],
  },
  {
    icon: <VisibilityIcon className="text-sky-600" />,
    title: "Vision",
    points: [
      { text: "Aim to build optimized and performant software that delivers real value." },
      { text: "Committed to staying updated with evolving technologies and continuous self-improvement." },
      { text: "Passionate about designing clean, efficient, and interactive user experiences." },
    ],
  },
];

export default function About() {
  return (
    <section 
      id="about"
      className="max-w-6xl mx-auto px-6 sm:px-8 py-24
                 bg-gradient-to-br from-blue-100 via-indigo-50 to-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-16
                   bg-gradient-to-r from-purple-600 via-indigo-600 to-sky-600
                   bg-clip-text text-transparent"
      >
        About Me
      </motion.h2>

      {aboutSections.map(({ icon, title, points }, sectionIndex) => (
        <motion.div
          key={title}
          className="glass-bg rounded-3xl p-8 mb-16 shadow-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={containerVariants}
        >
          <div className="flex items-center gap-4 mb-8">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-5xl p-2 bg-white rounded-full shadow-md"
            >
              {icon}
            </motion.div>
            <h3 className="text-3xl font-bold text-gray-800">{title}</h3>
          </div>
          <ul className="list-none space-y-4 text-lg text-gray-700">
            {points.map((point, pointIndex) => (
              <motion.li
                key={pointIndex}
                custom={pointIndex}
                variants={listVariants}
                whileHover={{ scale: 1.01, color: '#4c1d95', x: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="cursor-default pl-4 border-l-4 border-indigo-200"
              >
                {point.text}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}

      <style jsx>{`
        .glass-bg {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px) saturate(150%);
          -webkit-backdrop-filter: blur(12px) saturate(150%);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </section>
  );
}
