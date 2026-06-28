import { motion } from 'framer-motion';
import { FaCode, FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';

const ProfilesSection = () => {
  const profiles = [
    { label: 'LeetCode', value: 'leetcode.com/yourname', icon: FaCode },
    { label: 'GitHub', value: 'github.com/yourname', icon: FaGithub },
    { label: 'LinkedIn', value: 'linkedin.com/in/yourname', icon: FaLinkedin }
  ];

  return (
    <section className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 shadow-glow backdrop-blur-xl">
        <SectionTitle
          eyebrow="DSA & Coding Profiles"
          title="Consistent practice and a strong problem-solving mindset"
          description="I regularly solve DSA problems and contribute to coding platforms and open-source work."
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <motion.div
                key={profile.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-6 text-center"
              >
                <div className="mb-4 flex justify-center text-cyan-400">
                  <Icon size={24} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{profile.label}</p>
                <p className="mt-2 text-base text-slate-200">{profile.value}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-6 text-center text-slate-300">
          <p className="text-lg font-semibold text-white">Problems Solved</p>
          <p className="mt-2 text-3xl font-bold text-cyan-400">250+</p>
        </div>
      </div>
    </section>
  );
};

export default ProfilesSection;
