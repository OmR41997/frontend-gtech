import Image from "next/image";
import { TESTIMONIALS } from "@/constants/home";
import { QuoteIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function TestimonialsSection() {
  const [featured, ...supporting] = TESTIMONIALS;

  return (
    <section id="testimonials" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="site-container">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow="Client Feedback"
            title="Client Testimonials"
            description="What retail, education, and enterprise partners say about working with Gtech IT World."
          />
        </ScrollReveal>

        {/* Featured Editorial Quote + 2 Compact Supporting Quotes */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-xl border border-border border-l-4 border-l-primary bg-surface p-8 sm:p-10">
              <div>
                <QuoteIcon className="mb-5 h-9 w-9 text-primary/30" />
                <blockquote className="text-lg font-medium leading-relaxed text-secondary sm:text-xl">
                  &ldquo;{featured.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <Image
                  src={featured.avatar}
                  alt={featured.author}
                  width={52}
                  height={52}
                  className="h-13 w-13 rounded-full border border-border object-cover"
                />
                <div>
                  <h3 className="text-base font-bold text-secondary">
                    {featured.author}
                  </h3>
                  <p className="text-xs font-medium text-text-muted">
                    {featured.role}
                  </p>
                </div>
              </div>
            </article>
          </ScrollReveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {supporting.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                variant="right"
                delay={idx * 70}
                className="flex-1"
              >
                <article className="card-clean flex h-full flex-col justify-between p-6">
                  <p className="text-sm leading-relaxed text-text-muted">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border border-border object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-secondary">
                        {item.author}
                      </h3>
                      <p className="text-xs text-text-muted">{item.role}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
