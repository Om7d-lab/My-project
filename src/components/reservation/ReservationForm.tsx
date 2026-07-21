'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { locations } from '@/data/locations';
import { Input, Textarea } from '@/components/form/Field';
import Button from '@/components/Button';

const times = [
  '12:00',
  '13:00',
  '14:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];
const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8+'];
const steps = ['Location', 'Date', 'Time', 'Guests', 'Details', 'Requests', 'Confirm'];

type Data = {
  location: string;
  date: string;
  time: string;
  guests: string;
  name: string;
  phone: string;
  email: string;
  requests: string;
};

export default function ReservationForm() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState<Data>({
    location: '',
    date: '',
    time: '',
    guests: '',
    name: '',
    phone: '',
    email: '',
    requests: '',
  });

  const set = (k: keyof Data, v: string) => setData((d) => ({ ...d, [k]: v }));
  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canProceed = () => {
    switch (step) {
      case 0:
        return !!data.location;
      case 1:
        return !!data.date;
      case 2:
        return !!data.time;
      case 3:
        return !!data.guests;
      case 4:
        return !!data.name && !!data.phone;
      default:
        return true;
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (done) {
    const loc = locations.find((l) => l.id === data.location);
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-lg text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-olive/15"
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M5 13l4 4L19 7"
              stroke="#5C6B3C"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
        <h2 className="mt-8 font-display text-4xl font-light text-charcoal">
          Your table is requested.
        </h2>
        <p className="mt-4 text-espresso/70">
          Grazie, {data.name.split(' ')[0]}. We&apos;ve received your request for{' '}
          <strong>{data.guests}</strong> at{' '}
          <strong>{loc?.name.replace('Capri Pizza — ', '')}</strong> on{' '}
          <strong>{data.date}</strong> at <strong>{data.time}</strong>. Our team
          will call {data.phone} shortly to confirm.
        </p>
        <div className="mt-8">
          <Button
            onClick={() => {
              setDone(false);
              setStep(0);
              setData({
                location: '',
                date: '',
                time: '',
                guests: '',
                name: '',
                phone: '',
                email: '',
                requests: '',
              });
            }}
            variant="outline"
          >
            Make Another Booking
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                  i <= step
                    ? 'bg-tomato text-ivory'
                    : 'bg-charcoal/8 text-espresso/40'
                }`}
              >
                {i + 1}
              </span>
              {i < steps.length - 1 && (
                <span
                  className={`h-px flex-1 transition-colors ${
                    i < step ? 'bg-tomato' : 'bg-charcoal/12'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] uppercase tracking-wide2 text-espresso/50">
          Step {step + 1} of {steps.length} · {steps[step]}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {step === 0 && (
            <fieldset>
              <legend className="font-display text-3xl font-light text-charcoal">
                Where would you like to dine?
              </legend>
              <div className="mt-6 space-y-2">
                {locations.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => set('location', l.id)}
                    className={`flex w-full items-center justify-between border px-5 py-4 text-left transition-colors ${
                      data.location === l.id
                        ? 'border-tomato bg-tomato/5'
                        : 'border-charcoal/15 hover:border-charcoal/40'
                    }`}
                  >
                    <span>
                      <span className="block font-medium text-charcoal">
                        {l.name.replace('Capri Pizza — ', '')}
                      </span>
                      <span className="block text-sm text-espresso/60">
                        {l.area}, {l.emirate}
                      </span>
                    </span>
                    <span className="text-sm text-tomato">{l.rating} ★</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset>
              <legend className="font-display text-3xl font-light text-charcoal">
                Which day?
              </legend>
              <div className="mt-6">
                <Input
                  type="date"
                  min={today}
                  value={data.date}
                  onChange={(e) => set('date', e.target.value)}
                  label="Reservation date"
                  id="res-date"
                />
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="font-display text-3xl font-light text-charcoal">
                What time?
              </legend>
              <div className="mt-6 grid grid-cols-4 gap-2">
                {times.map((t) => (
                  <button
                    key={t}
                    onClick={() => set('time', t)}
                    className={`border py-3 text-sm transition-colors ${
                      data.time === t
                        ? 'border-tomato bg-tomato/5 text-tomato'
                        : 'border-charcoal/15 text-espresso/70 hover:border-charcoal/40'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend className="font-display text-3xl font-light text-charcoal">
                How many guests?
              </legend>
              <div className="mt-6 grid grid-cols-4 gap-2">
                {guestOptions.map((g) => (
                  <button
                    key={g}
                    onClick={() => set('guests', g)}
                    className={`border py-4 text-lg transition-colors ${
                      data.guests === g
                        ? 'border-tomato bg-tomato/5 text-tomato'
                        : 'border-charcoal/15 text-espresso/70 hover:border-charcoal/40'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="font-display text-3xl font-light text-charcoal">
                Your details
              </legend>
              <div className="mt-6 space-y-6">
                <Input
                  label="Full name"
                  id="res-name"
                  value={data.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Your name"
                  required
                />
                <Input
                  label="Phone"
                  id="res-phone"
                  type="tel"
                  value={data.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="05X XXX XXXX"
                  required
                />
                <Input
                  label="Email (optional)"
                  id="res-email"
                  type="email"
                  value={data.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="you@email.com"
                />
              </div>
            </fieldset>
          )}

          {step === 5 && (
            <fieldset>
              <legend className="font-display text-3xl font-light text-charcoal">
                Any special requests?
              </legend>
              <div className="mt-6">
                <Textarea
                  label="Special requests (optional)"
                  id="res-requests"
                  rows={4}
                  value={data.requests}
                  onChange={(e) => set('requests', e.target.value)}
                  placeholder="Birthday, high chair, dietary needs, seating preference…"
                />
              </div>
            </fieldset>
          )}

          {step === 6 && (
            <div>
              <h2 className="font-display text-3xl font-light text-charcoal">
                Confirm your booking
              </h2>
              <dl className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {[
                  [
                    'Location',
                    locations
                      .find((l) => l.id === data.location)
                      ?.name.replace('Capri Pizza — ', '') || '—',
                  ],
                  ['Date', data.date || '—'],
                  ['Time', data.time || '—'],
                  ['Guests', data.guests || '—'],
                  ['Name', data.name || '—'],
                  ['Phone', data.phone || '—'],
                  ['Requests', data.requests || 'None'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                      {k}
                    </dt>
                    <dd className="text-right text-sm text-charcoal">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          className="text-xs uppercase tracking-wide2 text-espresso/50 transition-colors hover:text-charcoal disabled:opacity-0"
        >
          ← Back
        </button>
        {step < steps.length - 1 ? (
          <Button
            onClick={() => canProceed() && next()}
            variant="solid"
            className={!canProceed() ? 'pointer-events-none opacity-40' : ''}
          >
            Continue
          </Button>
        ) : (
          <Button onClick={() => setDone(true)} variant="solid">
            Confirm Reservation
          </Button>
        )}
      </div>
    </div>
  );
}
