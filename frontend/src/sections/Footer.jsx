import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 py-8 sm:px-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-400">© 2026 Neha. All rights reserved.</p>
        <div className="flex items-center gap-4 text-slate-300">
          <a href="https://github.com/yourname" target="_blank" rel="noreferrer" className="transition hover:text-cyan-400">
            <FaGithub size={18} />
          </a>
          <a href="https://linkedin.com/in/yourname" target="_blank" rel="noreferrer" className="transition hover:text-cyan-400">
            <FaLinkedin size={18} />
          </a>
          <a href="mailto:neha@example.com" className="transition hover:text-cyan-400">
            <FaEnvelope size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
