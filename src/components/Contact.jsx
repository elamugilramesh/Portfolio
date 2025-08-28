import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const form = useRef();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSent(false);
    setError(false);
    setIsSubmitting(true);

    emailjs.sendForm(
      'YOUR_SERVICE_ID',      // Replace with your EmailJS service ID
      'YOUR_TEMPLATE_ID',     // Replace with your EmailJS template ID
      form.current,
      'YOUR_PUBLIC_KEY'       // Replace with your EmailJS public key
    )
    .then(() => {
      setSent(true);
      setIsSubmitting(false);
      form.current.reset();
    }, () => {
      setError(true);
      setIsSubmitting(false);
    });
  };

  // Variants for the main container's staggered entrance
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  // Variants for individual items within the container
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <motion.section
      id="contact"
      className="py-16 px-6 max-w-3xl mx-auto text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-700 mb-4 drop-shadow-md"
        variants={itemVariants}
      >
        Contact Me
      </motion.h2>
      
      {/* New agenda/quote text */}
      <motion.p
        className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-10"
        variants={itemVariants}
      >
        “Let's build something amazing together. I'm always open to discussing new projects, creative ideas, or opportunities.”
      </motion.p>

      <motion.div
        className="mb-10 space-y-4"
        variants={containerVariants}
      >
        <motion.a
          href="mailto:mugilraniram@gmail.com"
          variants={itemVariants}
          className="flex justify-center items-center gap-3 text-lg md:text-xl text-gray-700 cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <FiMail className="text-sky-500 text-2xl group-hover:text-sky-700 transition-colors" />
          <span className="hover:underline hover:text-sky-600 transition-colors">mugilraniram@gmail.com</span>
        </motion.a>
        <motion.a
          href="tel:+918838262412"
          variants={itemVariants}
          className="flex justify-center items-center gap-3 text-lg md:text-xl text-gray-700 cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <FiPhone className="text-sky-500 text-2xl group-hover:text-sky-700 transition-colors" />
          <span className="hover:underline hover:text-sky-600 transition-colors">8838262412</span>
        </motion.a>
      </motion.div>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="space-y-6 max-w-md mx-auto p-8 rounded-3xl bg-white/70 shadow-2xl backdrop-blur-lg border border-gray-200"
      >
        <motion.input
          whileFocus={{ scale: 1.02, boxShadow: '0 0 15px #0ea5e980' }}
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          autoComplete="off"
          className="w-full p-4 rounded-lg border border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all text-gray-800"
        />
        <motion.input
          whileFocus={{ scale: 1.02, boxShadow: '0 0 15px #0ea5e980' }}
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          autoComplete="off"
          className="w-full p-4 rounded-lg border border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all text-gray-800"
        />
        <motion.textarea
          whileFocus={{ scale: 1.02, boxShadow: '0 0 15px #0ea5e980' }}
          name="message"
          placeholder="Your Message"
          rows={5}
          required
          className="w-full p-4 rounded-lg border border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none transition-all text-gray-800"
        />
        <motion.button
          type="submit"
          whileHover={{
            scale: 1.05,
            background: 'linear-gradient(90deg, #0ea5e9, #c084fc)',
            color: '#fff',
            boxShadow: '0 12px 40px #8b5cf6cc',
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          disabled={isSubmitting}
          className="w-full py-3 rounded-full font-bold border-2 border-sky-500 bg-white text-sky-700 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </motion.button>
        {sent && (
          <motion.p
            className="mt-4 text-green-600 font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            Message sent successfully! I will get back to you soon.
          </motion.p>
        )}
        {error && (
          <motion.p
            className="mt-4 text-red-600 font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            Oops! Something went wrong. Please try again later.
          </motion.p>
        )}
      </form>
    </motion.section>
  );
}
