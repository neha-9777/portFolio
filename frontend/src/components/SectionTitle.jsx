const SectionTitle = ({ eyebrow, title, description, align = 'left' }) => {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`mb-10 flex flex-col ${alignment}`}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-base text-slate-300 sm:text-lg">{description}</p> : null}
    </div>
  );
};

export default SectionTitle;
