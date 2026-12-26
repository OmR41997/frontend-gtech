import Image from "next/image";
import { SITE_INFO } from "@/constants/site";

interface SectionHeadingProps {
  prefix: string;
  highlight?: string;
  suffix?: string;
  description: string;
  light?: boolean;
  showDivider?: boolean;
}

export function SectionHeading({
  prefix,
  highlight,
  suffix,
  description,
  light = false,
  showDivider = true,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-[34px] ${
          light ? "text-white" : "text-brand-navy"
        }`}
      >
        {prefix}{" "}
        {highlight ? (
          <span className={light ? "text-brand-orange" : "text-brand-blue"}>
            {highlight}
          </span>
        ) : null}
        {suffix ? ` ${suffix}` : null}
      </h2>

      {showDivider ? (
        <div className="my-3.5 flex items-center justify-center gap-3">
          <span
            className={`h-px w-10 ${
              light
                ? "bg-gradient-to-r from-transparent to-white/40"
                : "bg-gradient-to-r from-transparent to-brand-blue/35"
            }`}
            aria-hidden="true"
          />
          <Image
            src={SITE_INFO.titleIconPath}
            alt=""
            width={66}
            height={20}
            className="h-4 w-auto opacity-90"
            aria-hidden="true"
          />
          <span
            className={`h-px w-10 ${
              light
                ? "bg-gradient-to-l from-transparent to-white/40"
                : "bg-gradient-to-l from-transparent to-brand-blue/35"
            }`}
            aria-hidden="true"
          />
        </div>
      ) : null}

      <p
        className={`mt-2 text-sm leading-relaxed sm:text-[15.5px] ${
          light ? "text-white/85" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
