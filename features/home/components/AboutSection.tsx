import Image from "next/image";
import { ABOUT_HIGHLIGHT_IMAGE, PROCESS_STEPS } from "@/constants/home";

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900 sm:text-3xl">
              About <span className="text-brand-blue">Gtech It World</span>
            </h2>
            <h3 className="mt-2 text-base font-semibold text-neutral-700 sm:text-lg">
              Our goal has always been to serve our clients to grow their
              business using our unique solutions.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
              GTECH IT WORLD is a software company in Bilaspur working on
              extensive projects in the field of Software Development, Website
              Designing, Web Development, Mobile Application Development, CCTV
              Camera Installations, and business IT solutions. Our professionals
              are committed to delivering creative, high-quality work with a
              fast turnaround time across web and software technology.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PROCESS_STEPS.map((step) => (
                <div key={step.id} className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-brand-blue p-2.5 shadow-sm">
                    <Image
                      src={step.iconSrc}
                      alt={step.iconAlt}
                      width={80}
                      height={75}
                      className="h-11 w-11 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-neutral-900">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <Image
              src={ABOUT_HIGHLIGHT_IMAGE}
              alt="Web, mobile, cloud, and software development ecosystem illustration"
              width={440}
              height={560}
              className="h-auto w-full max-w-[380px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
