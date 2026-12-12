import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '19:30',
  guests: '2',
  requests: '',
};

const TIME_SLOTS = ['17:30', '18:15', '19:00', '19:30', '20:15', '21:00', '21:45'];

export function ReservationSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedDemo, setSubmittedDemo] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s().-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.date) next.date = 'Please select a preferred dining date.';
    if (!form.time) next.time = 'Please select a seating time.';
    if (!form.guests) next.guests = 'Please select party size.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // Clear demo state simulation (no live backend connected)
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedDemo({ ...form });
    }, 550);
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="reserve" className="relative bg-[#F5EFE6] py-24 text-[#1B1410] sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Editorial Invitation */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C85A32]">
              Reservations
            </p>
            <h2 className="font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
              Your Table <br />
              <span className="italic font-normal text-[#5E5045]">Awaits</span>
            </h2>
            <p className="text-base leading-relaxed text-[#463B32]">
              Join us for an unhurried evening in the Main Dining Room, at the Spirits &amp; Hearth
              Bar, or seated beside the Chef’s Kitchen Pass.
            </p>

            <div className="overflow-hidden rounded-3xl border border-[#1B1410]/10 shadow-[0_20px_50px_rgba(27,20,16,0.12)]">
              <img
                src="/images/craft-cocktail.jpg"
                alt="Smoked rosemary and blood orange craft cocktail on dark walnut bar"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <p className="text-xs leading-relaxed text-[#5E5045]">
              For parties of 7 or more, or private Courtyard Table buyouts, please note your
              preferences in the special requests field or contact our concierge directly.
            </p>
          </div>

          {/* Right: Interactive Reservation Interface */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#1B1410]/12 bg-[#FAF6F0] p-6 shadow-[0_24px_64px_rgba(27,20,16,0.08)] sm:p-10">
              {submittedDemo ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#6E7855]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4E573B]">
                    <CheckCircle2 className="h-4 w-4" />
                    Demo Reservation Preview
                  </div>
                  <h3 className="font-display text-3xl text-[#1B1410] sm:text-4xl">
                    Thank you, {submittedDemo.name}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5E5045]">
                    This is a <strong className="font-semibold text-[#1B1410]">frontend demonstration</strong>{' '}
                    with no live booking backend connected yet, so your table has not been booked on
                    a live server. Here is the validated request summary:
                  </p>

                  <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-[#1B1410]/12 bg-[#F5EFE6] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-[#5E5045]">Date</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1410]">{submittedDemo.date}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-[#5E5045]">Time</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1410]">{submittedDemo.time}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-[#5E5045]">Party Size</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1410]">
                        {submittedDemo.guests} {Number(submittedDemo.guests) === 1 ? 'Guest' : 'Guests'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-[#5E5045]">Contact</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1410]">{submittedDemo.email}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedDemo(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="rounded-full bg-[#1B1410] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4EDE2] transition-colors hover:bg-[#C85A32]"
                  >
                    Modify or Start New Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[#1B1410]/10 pb-4">
                    <h3 className="font-display text-2xl text-[#1B1410]">Request a Table</h3>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#5E5045]">
                      Demo Booking Form
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                        Guest Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Clara Vance"
                        className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] placeholder:text-[#A89B8C] focus:border-[#C85A32] focus:outline-none"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#B33919]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                        Email Address *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="clara@example.com"
                        className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] placeholder:text-[#A89B8C] focus:border-[#C85A32] focus:outline-none"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#B33919]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+1 (212) 555-0192"
                        className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] placeholder:text-[#A89B8C] focus:border-[#C85A32] focus:outline-none"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#B33919]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-guests" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" /> Number of Guests *
                        </span>
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => updateField('guests', e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] focus:border-[#C85A32] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={String(n)}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-date" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" /> Date *
                        </span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={form.date}
                        onChange={(e) => updateField('date', e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] focus:border-[#C85A32] focus:outline-none"
                        aria-invalid={Boolean(errors.date)}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-[#B33919]">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-time" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" /> Time *
                        </span>
                      </label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={(e) => updateField('time', e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] focus:border-[#C85A32] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-requests" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5045]">
                      Special Requests &amp; Dietary Notes
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      value={form.requests}
                      onChange={(e) => updateField('requests', e.target.value)}
                      placeholder="Allergies, anniversary seating, or Kitchen Pass preference..."
                      className="mt-2 w-full rounded-xl border border-[#1B1410]/20 bg-white px-4 py-3 text-sm text-[#1B1410] placeholder:text-[#A89B8C] focus:border-[#C85A32] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-[#C85A32] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EDE2] shadow-[0_12px_30px_rgba(200,90,50,0.28)] transition-all duration-300 hover:bg-[#DF6C42] disabled:opacity-60"
                  >
                    {submitting ? 'Preparing Request...' : 'Reserve Your Experience'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
