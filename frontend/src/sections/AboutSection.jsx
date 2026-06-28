import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const AboutSection = () => {
  return (
    <section id="about" className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="About Me"
          title="Recent graduate with a strong passion for software development"
          description="I enjoy turning ideas into scalable applications and solving real-world problems through code."
        />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid gap-8 rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 shadow-glow backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="space-y-4 text-slate-300">
            <p>I am a recent graduate with a strong foundation in programming, data structures, and full-stack development.</p>
            <p>I am passionate about Java, DSA, Spring Boot, React, and creating responsive web applications that provide value.</p>
            <p>I love solving coding problems, learning new technologies, and contributing to meaningful projects.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'Recent graduate',
              'Passionate about Java & DSA',
              'Interested in Spring Boot and React',
              'Looking for Software Developer opportunities'
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
