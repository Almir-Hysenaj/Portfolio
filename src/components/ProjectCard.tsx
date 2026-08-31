import { motion } from 'motion/react';

interface ProjectProps {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
}

const ProjectCard: React.FC<ProjectProps> = ({
  title,
  description,
  tech,
  github,
  demo,
  image,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group flex flex-col bg-[#1A1A1A] border border-[#2c2c2c] rounded-lg overflow-hidden shadow-md transition-colors duration-300 hover:bg-[#202020]"
    >
      {/* Image */}
      {image && (
        <div className="w-full aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
          {title}
        </h3>

        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-5">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((item) => (
            <span
              key={item}
              className="px-3 py-1 text-xs sm:text-sm rounded-md bg-[#252525] text-gray-300 border border-[#3d3d3d]"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-5 mt-auto">
          {github && (
            <motion.a
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-gray-300 hover:text-teal-400 transition-colors"
            >
              GitHub →
            </motion.a>
          )}

          {demo && (
            <motion.a
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-gray-300 hover:text-teal-400 transition-colors"
            >
              Live Demo →
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
