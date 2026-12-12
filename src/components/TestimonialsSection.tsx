import { GUEST_NOTES } from '../data/restaurantData';

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative border-y border-[rgba(244,237,226,0.08)] bg-[#1A1310] py-20 text-[#F4EDE2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              Guest Reflections
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-medium sm:text-5xl"
            >
              Notes From <span className="italic text-[#C9A46B]">the Table</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#B5A798]">
            Sample editorial guest reflections below are clearly marked placeholders ready to be
            replaced with verified diner reviews.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUEST_NOTES.map((note) => (
            <figure
              key={note.id}
              className="flex flex-col justify-between rounded-3xl border border-[rgba(244,237,226,0.12)] bg-[#140F0C] p-7"
            >
              <blockquote className="font-display text-xl italic leading-relaxed text-[#F4EDE2]">
                “{note.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-[rgba(244,237,226,0.1)] pt-4">
                <p className="text-sm font-semibold text-[#C9A46B]">{note.guest}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#B5A798]">
                  {note.context}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
