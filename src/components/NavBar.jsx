import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

// Define the navigation links
const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'internship', label: 'Internship' },
  { id: 'contact', label: 'Contact' }
];

// Animation variants for the mobile menu container
const mobileMenuVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 20,
      staggerChildren: 0.08,
      delayChildren: 0.1,
    }
  },
};

// Animation variants for the individual mobile menu links
const mobileLinkVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    }
  },
};

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  // Handle active link on page load and scroll
  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };

    // Set initial active hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-r from-white/80 to-sky-100/70 backdrop-blur-md shadow-lg font-[Inter,ui-sans-serif]">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-5 py-4">
        {/* Logo and Name */}
        <motion.span
          className="flex items-center gap-2 text-2xl font-extrabold bg-gradient-to-r from-sky-500 via-blue-600 to-violet-500 bg-clip-text text-transparent select-none drop-shadow-lg tracking-wide cursor-pointer"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 10 }}
          onClick={() => window.location.href = '#home'}
        >
          <EmojiEventsIcon style={{ fontSize: 30 }} /> Ela Mugil
        </motion.span>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-7 text-lg font-semibold">
          {navLinks.map(link => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              className={`relative text-sky-800 transition-colors after:block after:h-0.5 after:bg-gradient-to-r after:from-sky-400 after:to-fuchsia-400 after:scale-x-0 after:origin-left after:transition-transform
                ${activeHash === `#${link.id}` ? 'after:scale-x-100 text-fuchsia-600' : 'hover:after:scale-x-100'}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden">
          <motion.button
            onClick={() => setOpen(o => !o)}
            className="p-2 rounded-full drop-shadow-md bg-white hover:bg-sky-50 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {open ? <CloseIcon fontSize="large" sx={{ color: '#c026d3' }} /> : <MenuIcon fontSize="large" sx={{ color: '#0284c7' }} />}
            </motion.span>
          </motion.button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="absolute right-4 top-20 w-48 bg-white rounded-xl shadow-2xl p-4 space-y-2 z-50 overflow-hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {navLinks.map(link => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2 px-3 rounded-lg font-semibold transition-colors
                    ${activeHash === `#${link.id}` ? 'bg-fuchsia-100 text-fuchsia-600' : 'text-sky-700 hover:bg-sky-50 hover:text-blue-600'}`}
                  variants={mobileLinkVariants}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}