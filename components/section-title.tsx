type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-bold text-slate-900 md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-3xl text-pretty text-slate-600 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
