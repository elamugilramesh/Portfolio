import { motion } from 'framer-motion';
// Material Icons
import CodeIcon from '@mui/icons-material/Code';
import CssIcon from '@mui/icons-material/Css';
import DeviceHubIcon from '@mui/icons-material/DeviceHub'; // React (analogy)
import MemoryIcon from '@mui/icons-material/Memory'; // Flutter (analogy)
import LanIcon from '@mui/icons-material/Lan';
import SecurityIcon from '@mui/icons-material/Security';
import WebAssetIcon from '@mui/icons-material/WebAsset';
// Certification icons
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import GitHubIcon from '@mui/icons-material/GitHub';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const skills = [
  { name: "HTML", icon: <CodeIcon fontSize="large"/>, color: "from-orange-400 via-orange-300 to-yellow-200 glow-orange" },
  { name: "CSS", icon: <CssIcon fontSize="large"/>, color: "from-blue-500 via-blue-400 to-cyan-200 glow-blue" },
  { name: "React", icon: <DeviceHubIcon fontSize="large"/>, color: "from-cyan-400 via-cyan-200 to-blue-100 glow-cyan" },
  { name: "Flutter", icon: <MemoryIcon fontSize="large"/>, color: "from-blue-400 via-sky-300 to-teal-200 glow-sky" },
  { name: "Networking", icon: <LanIcon fontSize="large"/>, color: "from-sky-500 via-sky-300 to-cyan-100 glow-sky" },
  { name: "Cyber Security", icon: <SecurityIcon fontSize="large"/>, color: "from-yellow-400 via-orange-200 to-amber-100 glow-yellow" },
  { name: "Frontend Dev", icon: <WebAssetIcon fontSize="large"/>, color: "from-violet-500 via-pink-300 to-fuchsia-200 glow-violet" }
];
const certifications = [
  { name: "CCNA", icon: <WorkspacePremiumIcon fontSize="large"/>, color: "from-fuchsia-500 via-fuchsia-400 to-violet-100 glow-fuchsia" },
  { name: "GitHub Foundation", icon: <GitHubIcon fontSize="large"/>, color: "from-gray-900 via-gray-800 to-gray-400 glow-gray" },
  { name: "Generative AI Fundamentals", icon: <SmartToyIcon fontSize="large"/>, color: "from-sky-700 via-cyan-400 to-blue-100 glow-cyan" },
];
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92 },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.11, type: "spring", stiffness: 240 }
  })
};
// Custom glow utilities in Tailwind config or add this to index.css for extra glow
/* 
.glow-orange { box-shadow: 0 0 18px 2px #fdba74aa; }
.glow-blue { box-shadow: 0 0 18px 2px #60a5faaa; }
.glow-cyan { box-shadow: 0 0 18px 2px #22d3eeaa; }
.glow-sky  { box-shadow: 0 0 18px 2px #38bdf8aa; }
.glow-violet { box-shadow: 0 0 18px 2px #a78bfa99; }
.glow-fuchsia { box-shadow: 0 0 18px 2px #d946ef99; }
.glow-yellow { box-shadow: 0 0 18px 2px #fde047b2; }
.glow-gray { box-shadow: 0 0 18px 2px #64748baa; }
*/

export default function SkillsCerts() {
  return (
    <motion.section
      id="skills"
      className="py-16 px-6 max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl text-sky-800 font-bold mb-10 text-center drop-shadow-glow">
        Skills & Certifications
      </h2>
      <div className="md:flex md:space-x-16 space-y-12 md:space-y-0 justify-center items-start">
        {/* Skills */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-sky-700 mb-6 text-center">Technical Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className={`rounded-xl shadow-lg p-7 flex flex-col items-center bg-gradient-to-br ${skill.color} hover:scale-[1.08] transition-all duration-300 ease-out relative overflow-hidden ${skill.color.split(' ').find(c => c.startsWith('glow-'))}`}
              >
                <span className="mb-2 text-4xl animate-pulse">{skill.icon}</span>
                <span className="mt-1 text-lg font-bold text-gray-900 drop-shadow-sm">{skill.name}</span>
                <span className={`absolute -z-10 opacity-40 blur-2xl duration-700 inset-0 animate-spin-slow rounded-full ${skill.color}`}></span>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Certifications */}
        <div className="flex-1 mt-14 md:mt-0">
          <h3 className="text-xl font-bold text-fuchsia-700 mb-6 text-center">Certifications</h3>
          <div className="flex flex-col space-y-8 items-center">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className={`rounded-xl shadow-lg p-7 min-w-[240px] max-w-xs flex items-center gap-5 bg-gradient-to-bl ${cert.color} hover:scale-[1.07] transition-all duration-300 ease-out relative overflow-hidden ${cert.color.split(' ').find(c => c.startsWith('glow-'))}`}
              >
                <span className="text-3xl animate-pulse">{cert.icon}</span>
                <span className="text-base font-semibold text-fuchsia-800 drop-shadow-sm">{cert.name}</span>
                <span className={`absolute -z-10 opacity-30 blur-2xl duration-700 inset-0 animate-spin-slow rounded-full ${cert.color}`}></span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
