type BadgeTone =
  | "green"
  | "blue"
  | "orange"
  | "red"
  | "slate"
  | "purple";

const TONE_CLASS: Record<BadgeTone, string> = {
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  blue: "bg-primary-tint text-primary border-primary/20",
  orange: "bg-accent-tint text-accent border-accent/20",
  red: "bg-rose-50 text-rose-700 border-rose-200",
  slate: "bg-surface-alt text-text-muted border-border",
  purple: "bg-violet-50 text-violet-700 border-violet-200",
};

const STATUS_TONES: Record<string, BadgeTone> = {
  active: "green",
  published: "green",
  resolved: "green",
  selected: "green",
  shortlisted: "blue",
  reviewing: "blue",
  interview_scheduled: "purple",
  pending: "orange",
  draft: "slate",
  inactive: "slate",
  closed: "slate",
  withdrawn: "slate",
  rejected: "red",
  "super-admin": "orange",
  vendor: "blue",
  franchise: "purple",
  full_time: "blue",
  part_time: "orange",
  remote: "purple",
  intern: "slate",
  hardware: "blue",
  software: "orange",
};

export function formatLabel(value: string): string {
  return value.replace(/[_-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function StatusBadge({
  value,
  tone,
}: {
  value: string;
  tone?: BadgeTone;
}) {
  const resolvedTone = tone ?? STATUS_TONES[value.toLowerCase()] ?? "slate";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide whitespace-nowrap ${TONE_CLASS[resolvedTone]}`}
    >
      {formatLabel(value)}
    </span>
  );
}
