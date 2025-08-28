import { motion } from 'framer-motion';

const projects = [
  {
    title: "Placement Management System",
    stack: "React, Node JS, MongoDB",
    desc: "Web app for student registration, profile updates, job applications with real-time notifications, recruiter access, and analytics."
  },
  {
    title: "NCC Cadet Management System",
    stack: "HTML, CSS, JavaScript",
    desc: "Efficient cadet details, attendance tracking, events, and performance record management system."
  },
  {
    title: "Credit Card Fraud Detection",
    stack: "HTML, CSS",
    desc: "Real-time fraud detection system for credit cards minimizing false positives and improving user experience."
  },
  {
    title: "IoT Air Pollution Monitoring System",
    stack: "IoT, Sensors",
    desc: "Smart device detecting harmful gases and dust, sending data real-time to mobile apps or websites."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 250, damping: 20 } },
  hover: { scale: 1.06, boxShadow: "0 12px 40px rgba(196, 181, 253, 0.7)" },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-gradient-to-tr from-sky-100 via-white to-fuchsia-100 relative overflow-hidden"
    >
      <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-fuchsia-700 to-blue-600 mb-12 text-center drop-shadow-lg">
        Projects
      </h2>
      <motion.div
        className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {projects.map(({ title, stack, desc }, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover="hover"
            className="glass-effect rounded-3xl p-8 shadow-lg bg-white/70 border border-sky-200"
          >
            <h3 className="text-2xl font-semibold text-sky-700 mb-3">{title}</h3>
            <span className="inline-block mb-5 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-400 text-white font-mono text-sm">
              {stack}
            </span>
            <p className="text-gray-700 leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
