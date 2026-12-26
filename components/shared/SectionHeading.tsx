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
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2
        className={`text-2xl font-bold uppercase tracking-wide sm:text-3xl ${
          light ? "text-white" : "text-neutral-900"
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
        <div className="my-3 flex justify-center">
          <Image
            src={SITE_INFO.titleIconPath}
            alt=""
            width={66}
            height={20}
            className="h-5 w-[66px]"
            aria-hidden="true"
          />
        </div>
      ) : null}
      <p
        className={`mt-2 text-sm leading-relaxed sm:text-[15px] ${
          light ? "text-white/90" : "text-neutral-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
