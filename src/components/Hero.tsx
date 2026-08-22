import { FaEnvelope, FaLinkedin, FaGithub, FaFilePdf } from 'react-icons/fa';
import CV from '../assets/CV.pdf';

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 sm:px-8"
    >
      <div className="max-w-5xl">
        {/* Location */}
        <p className="text-sm sm:text-base text-gray-300 mb-3">
          Based in Leeds, UK
        </p>

        {/* Name */}
        <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tight text-teal-400 mb-3">
          Almir Hysenaj
        </h1>

        {/* Title */}
        <h2 className="text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight text-white">
          FULLSTACK
        </h2>

        <h2 className="text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight text-white">
          DEVELOPER
        </h2>

        <p className="mt-6 max-w-2xl mx-auto text-[clamp(0.95rem,1.5vw,1.1rem)] leading-relaxed text-gray-400">
          Second-year Computer Science student at the University of Leeds,
          interested in full-stack development and building practical
          applications.
        </p>

        {/* Contact links */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-x-6 gap-y-4">
          <a
            href="mailto:almir.hysenaj@outlook.com"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-gray-400 transition-colors"
          >
            <FaEnvelope />
            <span>Email</span>
          </a>

          <a
            href="https://github.com/Almir-Hysenaj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-gray-400 transition-colors"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/almir-hysenaj-84b20629a/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-gray-400 transition-colors"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>

          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm sm:text-base text-gray-300 hover:text-gray-400 transition-colors"
          >
            <FaFilePdf />
            <span>CV</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
