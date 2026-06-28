import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { skillGroups } from '../data/portfolioData';

const SkillsSection = () => {
  return (
    <section id="skills" className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Skills"
          title="Core technologies I enjoy working with"
          description="A blend of programming, frontend, backend, databases, and developer tools that power my projects."
          align="center"
        />
        <div className="space-y-10">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 shadow-glow backdrop-blur-xl"
            >
              <h3 className="mb-5 text-xl font-semibold text-white">{group.title}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.name}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className="flex items-center gap-3 rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4"
                    >
                      <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                        <Icon size={18} />
                      </div>
                      <span className="text-sm font-medium text-slate-200">{item.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
