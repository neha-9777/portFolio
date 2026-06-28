import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { certifications } from '../data/portfolioData';

const CertificationsSection = () => {
  return (
    <section className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Certifications"
          title="Recognitions that support my growth"
          description="A few certifications that reflect my commitment to continuous learning and practical skills."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-[1.5rem] border border-cyan-400/20 bg-slate-900/65 p-6 shadow-glow backdrop-blur-xl"
            >
              <div className="mb-4 h-12 w-12 rounded-2xl bg-cyan-400/10 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">{cert.title}</h3>
              <p className="mt-2 text-slate-300">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
