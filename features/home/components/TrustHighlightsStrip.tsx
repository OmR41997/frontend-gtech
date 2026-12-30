import {
  BsClipboardCheck,
  BsHeadset,
  BsPeople,
  BsShieldCheck,
} from "react-icons/bs";

const STATS_ITEMS = [
  {
    value: "500+",
    label: "Projects Completed",
    icon: BsClipboardCheck,
  },
  {
    value: "300+",
    label: "Happy Clients",
    icon: BsPeople,
  },
  {
    value: "50+",
    label: "Product Models",
    icon: BsShieldCheck,
  },
  {
    value: "24/7",
    label: "Support",
    icon: BsHeadset,
  },
];

export function TrustHighlightsStrip() {
  return (
    <section
      aria-label="Gtech IT World key statistics"
      className="relative overflow-hidden border-y border-[#dbeaf8] bg-gradient-to-r from-[#eaf4fd] via-[#f4f9ff] to-[#e6f2fd] py-11 sm:py-14"
    >
      {/* Subtle layered organic wave shapes inside the stats ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M0,45 C180,10 340,95 560,72 C820,46 1120,130 1440,55 L1440,160 L0,160 Z"
          fill="#d9ebfc"
          fillOpacity="0.58"
        />
        <path
          d="M0,120 C220,75 420,145 700,115 C980,86 1220,145 1440,100 L1440,160 L0,160 Z"
          fill="#c9e2fa"
          fillOpacity="0.48"
        />
      </svg>

      <div className="site-container relative z-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-[#c5daee]">
          {STATS_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left lg:px-6"
              >
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/90 text-[#0b539b] shadow-[0_8px_22px_-10px_rgba(11,83,155,0.28)] ring-1 ring-white sm:h-14 sm:w-14">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[26px] leading-none font-extrabold tracking-[-0.025em] text-[#0b539b] sm:text-[30px]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-tight font-medium text-[#2d3a4b] sm:text-[13.5px]">
                    {item.label}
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
