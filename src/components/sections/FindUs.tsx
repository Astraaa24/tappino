import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/config";

export function FindUs() {
  const { address, hours } = siteConfig;

  return (
    <section
      id="find-us"
      className="bg-cream py-20 sm:py-28"
      aria-labelledby="find-us-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="06 — Location"
          title="Find Us"
          subtitle="Pull up. Grab a seat. Or take it to go — either way, the coffee's waiting."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-10">
            <address className="not-italic">
              <h3 className="font-sans text-xs tracking-[0.3em] text-espresso/50 uppercase">
                Address
              </h3>
              <p className="mt-3 font-display text-2xl text-espresso">
                {address.line1}
              </p>
              <p className="mt-1 font-sans text-base text-espresso/70">
                {address.city}, {address.state}{address.pincode ? ` ${address.pincode}` : ""}
              </p>
            </address>

            <div>
              <h3 className="font-sans text-xs tracking-[0.3em] text-espresso/50 uppercase">
                Hours
              </h3>
              <dl className="mt-3 space-y-2">
                {hours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex justify-between gap-4 font-sans text-sm text-espresso/80"
                  >
                    <dt>{slot.days}</dt>
                    <dd>{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-sans text-xs tracking-[0.3em] text-espresso/50 uppercase">
                Contact
              </h3>
              <div className="mt-3 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-burgundy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                >
                  WhatsApp
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-burgundy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden bg-beige lg:aspect-auto lg:min-h-[400px]">
            <iframe
              title="Tappino location on Google Maps"
              src={siteConfig.mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
