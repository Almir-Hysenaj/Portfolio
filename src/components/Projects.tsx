import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-24 py-20 px-6 sm:px-8 md:px-20">
      {/* Section title */}
      <h2 className="text-white text-center text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight mb-14">
        My Projects
      </h2>

      {/* Project grid */}
      <div className="max-w-5xl mx-auto grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
