import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function ContactFooterSection() {
  const mapQuery = encodeURIComponent(RESTAURANT_INFO.address);

  return (
    <footer
      id="contact"
      className="relative bg-[#140F0C] pt-24 pb-12 text-[#F4EDE2] border-t border-[rgba(244,237,226,0.1)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Closing Editorial Statement */}
        <div className="flex flex-col justify-between gap-8 border-b border-[rgba(244,237,226,0.12)] pb-14 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              Contact &amp; Location
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.04] sm:text-5xl lg:text-6xl">
              Find Us by the <span className="italic text-[#C9A46B]">Warmth of the Hearth</span>
            </h2>
          </div>
          <a
            href="#reserve"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C85A32] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EDE2] transition-all duration-300 hover:bg-[#DF6C42]"
          >
            Reserve Your Experience
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Contact Details + Hours + Map Integration */}
        <div className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12">
          {/* Address & Direct Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A46B]">
                <MapPin className="h-4 w-4 text-[#C85A32]" />
                Address
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#D8CEC0]">
                {RESTAURANT_INFO.address}
              </p>
              <p className="mt-1 text-xs text-[#B5A798]">{RESTAURANT_INFO.coordinatesLabel}</p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A46B]">
                Concierge &amp; Inquiries
              </p>
              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center gap-2.5 text-sm text-[#D8CEC0] transition-colors hover:text-[#C9A46B]"
              >
                <Phone className="h-4 w-4 text-[#C85A32]" />
                {RESTAURANT_INFO.phone}
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="flex items-center gap-2.5 text-sm text-[#D8CEC0] transition-colors hover:text-[#C9A46B]"
              >
                <Mail className="h-4 w-4 text-[#C85A32]" />
                {RESTAURANT_INFO.email}
              </a>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A46B]">
                Follow Solis
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {[
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'Journal', href: '#story' },
                  { label: 'Private Dining', href: '#reserve' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="rounded-full border border-[rgba(244,237,226,0.18)] px-4 py-1.5 text-xs text-[#D8CEC0] transition-colors hover:border-[#C9A46B] hover:text-[#C9A46B]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-4 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A46B]">
              <Clock className="h-4 w-4 text-[#C85A32]" />
              Opening Hours
            </p>
            <ul className="space-y-3 border-t border-[rgba(244,237,226,0.1)] pt-4">
              {RESTAURANT_INFO.hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-baseline justify-between gap-4 border-b border-[rgba(244,237,226,0.06)] pb-3 text-sm"
                >
                  <span className="text-[#D8CEC0]">{row.days}</span>
                  <span className="text-right text-[#B5A798]">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Location & Map Card */}
          <div className="lg:col-span-4">
            <div className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(201,164,107,0.25)] bg-[#1E1713] p-6">
              <img
                src="/images/dining-atmosphere.jpg"
                alt="Solis Mercer Courtyard exterior ambiance"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0C] via-[#140F0C]/75 to-[#140F0C]/60" />

              <div className="relative z-10">
                <span className="inline-block rounded-full border border-[rgba(201,164,107,0.4)] bg-[#140F0C]/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#C9A46B]">
                  Mercer Courtyard · Arts District
                </span>
                <p className="mt-4 font-display text-2xl text-[#F4EDE2]">
                  418 Mercer Courtyard
                </p>
                <p className="mt-1 text-xs text-[#B5A798]">
                  Valet evening service available Friday &amp; Saturday from 5:30 PM.
                </p>
              </div>

              <a
                href={`https://maps.google.com/?q=${mapQuery}`}
                target="_blank"
                rel="noreferrer noopener"
                className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(244,237,226,0.28)] bg-[#140F0C]/85 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4EDE2] transition-colors hover:border-[#C9A46B] hover:text-[#C9A46B]"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[rgba(244,237,226,0.1)] pt-8 text-xs text-[#B5A798] sm:flex-row">
          <p className="font-display text-lg tracking-[0.18em] text-[#F4EDE2] uppercase">
            Solis · Hearth, Craft &amp; Table
          </p>
          <p>
            © {new Date().getFullYear()} SOLIS Culinary Experience. Sample editorial showcase.
          </p>
        </div>
      </div>
    </footer>
  );
}
