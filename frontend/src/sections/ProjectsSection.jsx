import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../data/portfolioData';

const ProjectsSection = () => {
  return (
    <section id="projects" className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Projects"
          title="Selected projects that highlight my skills"
          description="Each project reflects my approach to building polished, functional, and thoughtful web experiences."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/65 shadow-glow backdrop-blur-xl"
            >
              <div className="h-44 bg-gradient-to-br from-cyan-500/20 via-slate-800 to-slate-950 p-6">
                <div className="flex h-full items-center justify-center rounded-[1.5rem] border border-cyan-400/20 bg-slate-950/80 text-center text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
                  {project.title}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={project.liveDemo} target="_blank" rel="noreferrer" className="rounded-full bg-cyan-500 px-4 py-2 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                    Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-400/30 px-4 py-2 text-center text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10">
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
