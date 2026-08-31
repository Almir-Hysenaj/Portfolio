import { motion } from 'motion/react';
import { FaEnvelope, FaLinkedin, FaGithub, FaFilePdf } from 'react-icons/fa';
import CV from '../assets/CV.pdf';

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
};

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 sm:px-8"
    >
      <motion.div
        className="max-w-5xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Location */}
        <motion.p
          variants={item}
          className="text-sm sm:text-base text-gray-300 mb-3"
        >
          Based in Leeds, UK
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight text-teal-400 mb-3"
        >
          Almir Hysenaj
        </motion.h1>

        {/* Title */}
        <motion.h2
          variants={item}
          className="text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight text-white"
        >
          FULLSTACK
        </motion.h2>

        <motion.h2
          variants={item}
          className="text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight text-white"
        >
          DEVELOPER
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl mx-auto text-[clamp(0.95rem,1.5vw,1.1rem)] leading-relaxed text-gray-400"
        >
          Second-year Computer Science student at the University of Leeds,
          interested in full-stack development and building practical
          applications.
        </motion.p>

        {/* Contact links */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap justify-center items-center gap-x-6 gap-y-4"
        >
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="mailto:almir.hysenaj@outlook.com"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-teal-400 transition-colors"
          >
            <FaEnvelope />
            <span>Email</span>
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="https://github.com/Almir-Hysenaj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-teal-400 transition-colors"
          >
            <FaGithub />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="https://www.linkedin.com/in/almir-hysenaj-84b20629a/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-teal-400 transition-colors"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-teal-400 transition-colors"
          >
            <FaFilePdf />
            <span>CV</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
