import { motion } from 'motion/react';
import {
  FaPython,
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaDocker,
  FaAws,
} from 'react-icons/fa';

import {
  SiTypescript,
  SiC,
  SiPostgresql,
  SiExpress,
  SiTailwindcss,
  SiVite,
  SiPandas,
  SiNumpy,
} from 'react-icons/si';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: FaJs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: FaPython },
      { name: 'C', icon: SiC },
      { name: 'SQL', icon: SiPostgresql },
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'React', icon: FaReact },
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express', icon: SiExpress },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Vite', icon: SiVite },
      { name: 'Pandas', icon: SiPandas },
      { name: 'NumPy', icon: SiNumpy },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'AWS', icon: FaAws },
      { name: 'Docker', icon: FaDocker },
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24 py-20 px-6 sm:px-8 md:px-20">
      <h2 className="text-white text-center text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight mb-14">
        Technical Skills
      </h2>

      <div className="max-w-5xl mx-auto space-y-10">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-white text-xl font-semibold mb-5 text-center">
              {category.title}
            </h3>

            <div className="flex flex-wrap justify-center gap-4">
              {category.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="flex items-center gap-3 px-5 py-3 rounded-lg border border-[#4d4d4d] bg-[#1A1A1A] text-gray-200 shadow-sm transition-colors duration-200 hover:bg-[#252525] hover:border-gray-500"
                  >
                    {Icon && <Icon className="w-5 h-5 text-teal-500" />}
                    <span className="font-medium">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
