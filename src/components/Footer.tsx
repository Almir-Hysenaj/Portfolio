import { motion } from 'motion/react';
import { FaEnvelope, FaGithub, FaLinkedin, FaFilePdf } from 'react-icons/fa';
import CV from '../assets/CV.pdf';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-[#2d2d2d] px-6 sm:px-8 md:px-20 py-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Almir Hysenaj
        </p>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-7">
          {/* Email */}
          <motion.a
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            href="mailto:almir.hysenaj@outlook.com"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400 transition-colors"
          >
            <FaEnvelope className="w-4 h-4" />
            <span>Email</span>
          </motion.a>

          {/* GitHub */}
          <motion.a
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            href="https://github.com/Almir-Hysenaj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400 transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            <span>GitHub</span>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            href="https://www.linkedin.com/in/almir-hysenaj-84b20629a/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400 transition-colors"
          >
            <FaLinkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </motion.a>

          {/* CV */}
          <motion.a
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400 transition-colors"
          >
            <FaFilePdf className="w-4 h-4" />
            <span>CV</span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
