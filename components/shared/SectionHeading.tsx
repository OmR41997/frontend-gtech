interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  prefix?: string;
  highlight?: string;
  suffix?: string;
  description: string;
  light?: boolean;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  prefix,
  highlight,
  suffix,
  description,
  light = false,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const resolvedTitle =
    title ?? [prefix, highlight, suffix].filter(Boolean).join(" ");
  const spacingClass = className ?? "mb-8 lg:mb-10";

  return (
    <div
      className={`${spacingClass} ${
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      }`}
    >
      {eyebrow ? (
        <p
          className={`mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] ${
            isCenter ? "justify-center" : "justify-start"
          } ${light ? "text-white/80" : "text-primary"}`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-5 rounded-full bg-accent"
          />
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={`text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl lg:text-[32px] ${
          light ? "text-white" : "text-secondary"
        }`}
      >
        {resolvedTitle}
      </h2>

      <p
        className={`mt-2.5 text-sm leading-relaxed sm:text-[15px] ${
          light ? "text-slate-300" : "text-text-muted"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
