import { BsAward, BsGear, BsHeadset, BsShieldCheck } from "react-icons/bs";

const TRUST_ITEMS = [
  {
    title: "Trusted Products",
    subtitle: "Genuine & Reliable",
    icon: BsShieldCheck,
  },
  {
    title: "Expert Support",
    subtitle: "Pre & Post Sales",
    icon: BsHeadset,
  },
  {
    title: "Complete Solutions",
    subtitle: "Security + IT + Software",
    icon: BsGear,
  },
  {
    title: "Business Focused",
    subtitle: "For Every Industry",
    icon: BsAward,
  },
];

export function TrustHighlightsStrip() {
  return (
    <section
      aria-label="Why choose Gtech IT World"
      className="border-b border-slate-200/80 bg-[#edf2f7] py-6 sm:py-7"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-300/80">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-4 lg:justify-center lg:px-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center text-[#0d5ca6]">
                  <Icon className="h-9 w-9" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] leading-snug font-bold text-[#102033]">
                    {item.title}
                  </p>
                  <p className="text-[13px] leading-snug text-[#536478]">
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
