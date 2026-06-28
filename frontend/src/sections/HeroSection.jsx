import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden px-6 py-20 sm:px-8 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Fresher Java Full Stack Developer
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-cyan-400">Neha</span>.
          </h1>
          <p className="mt-6 text-lg text-slate-300 sm:text-xl">
            I build modern web applications with Java, Spring Boot, React, and clean user experiences for real-world problems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Download Resume <FiArrowRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-cyan-400/40 px-6 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-cyan-400/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl">
            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-8">
              <div className="flex items-center justify-center">
                <div className="h-56 w-56 rounded-full border border-cyan-400/30 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.2),_transparent_55%)] p-4">
                  <div className="flex h-full items-center justify-center rounded-full border border-cyan-400/30 bg-slate-950/80 text-6xl font-semibold text-cyan-400">
                    N
                  </div>
                </div>
              </div>
              <div className="mt-8 space-y-3 text-center text-sm text-slate-300">
                <p className="text-xl font-semibold text-white">Building scalable, user-focused products</p>
                <p>Java • Spring Boot • React • REST APIs</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
