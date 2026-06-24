import { Phone, Mail } from "lucide-react";
import { SITE } from "@/content/site";
import { Button } from "@/components/ui/Button";

interface ContactCtaProps {
  title?: string;
  text?: string;
}

export function ContactCta({
  title = "Wir freuen uns auf Ihre Anfrage",
  text = "Wir beraten Sie unverbindlich und erstellen ein faires Angebot, das genau zu Ihrem Haushalt passt.",
}: ContactCtaProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-primary-dark)]">
      <div className="absolute inset-0 opacity-[0.06]">
        <div
          aria-hidden
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>
      <div className="site-container relative py-20 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-primary-light)]">
              Kontakt
            </p>
            <h2 className="mt-4 text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-[1.7] text-white/80">{text}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-lg)] border border-white/15 bg-white/5 p-7 backdrop-blur sm:p-8">
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)]/10 text-[var(--color-primary-light)]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/55">
                      Telefon
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 block text-[1.1rem] font-semibold text-white hover:text-[var(--color-primary-light)]"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)]/10 text-[var(--color-primary-light)]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/55">
                      E-Mail
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-1 block break-all text-[0.95rem] font-medium text-white hover:text-[var(--color-primary-light)]"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </li>
              </ul>
              <div className="mt-7">
                <Button href="/kontakt/" variant="primary" className="w-full">
                  Kostenlose Anfrage stellen
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
