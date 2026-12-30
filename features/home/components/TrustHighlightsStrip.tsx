import {
  BsAward,
  BsHeadset,
  BsShieldCheck,
  BsTools,
} from "react-icons/bs";

const TRUST_ITEMS = [
  {
    title: "Quality Products",
    subtitle: "Genuine & Reliable",
    icon: BsShieldCheck,
  },
  {
    title: "Professional Installation",
    subtitle: "By Expert Technicians",
    icon: BsTools,
  },
  {
    title: "After-Sales Support",
    subtitle: "Fast & Friendly",
    icon: BsHeadset,
  },
  {
    title: "Trusted Partner",
    subtitle: "15+ Years in Security",
    icon: BsAward,
  },
];

export function TrustHighlightsStrip() {
  return (
    <section
      aria-label="Why choose Gtech IT World"
      className="border-y border-white/10 bg-[#091c32] py-5 sm:py-6"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 lg:justify-center lg:px-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] leading-snug font-bold text-white">
                    {item.title}
                  </p>
                  <p className="text-xs leading-snug text-slate-400">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
