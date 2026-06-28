import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { educationTimeline } from '../data/portfolioData';

const EducationSection = () => {
  return (
    <section className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Education"
          title="Academic background"
          description="My education laid the foundation for my interest in software engineering and product development."
        />
        <div className="space-y-6">
          {educationTimeline.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-6 shadow-glow backdrop-blur-xl"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">{item.year}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.degree}</h3>
                  <p className="mt-1 text-slate-300">{item.college}</p>
                </div>
                <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                  CGPA: {item.cgpa}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
