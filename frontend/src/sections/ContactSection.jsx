import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import { contactLinks } from '../data/portfolioData';

const ContactSection = () => {
  return (
    <section id="contact" className="px-6 py-20 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 shadow-glow backdrop-blur-xl">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s connect and build something meaningful"
          description="I’m actively looking for software developer opportunities and would love to hear from you."
          align="center"
        />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4 transition hover:border-cyan-400/40">
                  <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{link.label}</p>
                    <p className="text-sm text-slate-200">{link.value}</p>
                  </div>
                </a>
              );
            })}
          </div>
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Your Name" />
            <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Your Email" />
            <textarea className="min-h-32 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Your Message" />
            <button className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
              Send Message <FiSend />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
