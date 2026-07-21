'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { locations } from '@/data/locations';
import { Input, Textarea, Select } from '@/components/form/Field';
import Button from '@/components/Button';

const eventTypes = [
  'Birthday',
  'Corporate Dinner',
  'Family Gathering',
  'Celebration',
  'Private Party',
  'Other',
];
const budgets = ['Under AED 1,000', 'AED 1,000–3,000', 'AED 3,000–6,000', 'AED 6,000+'];

export default function InquiryForm({ context = 'Event' }: { context?: string }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-olive/30 bg-olive/5 p-10 text-center"
      >
        <h3 className="font-display text-3xl font-light text-charcoal">
          Grazie — your enquiry is in.
        </h3>
        <p className="mt-3 text-espresso/70">
          Our events team will be in touch within one business day to craft your{' '}
          {context.toLowerCase()}.
        </p>
        <div className="mt-6">
          <Button onClick={() => setSent(false)} variant="outline">
            Send Another
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-6 sm:grid-cols-2"
    >
      <Input label="Full name" id="iq-name" name="name" required />
      <Input label="Phone" id="iq-phone" name="phone" type="tel" required />
      <Input label="Email" id="iq-email" name="email" type="email" required />
      <Select label="Event type" id="iq-type" name="type" defaultValue="">
        <option value="" disabled>
          Select…
        </option>
        {eventTypes.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </Select>
      <Input
        label="Number of guests"
        id="iq-guests"
        name="guests"
        type="number"
        min={1}
        placeholder="e.g. 20"
        required
      />
      <Select label="Preferred location" id="iq-loc" name="location" defaultValue="">
        <option value="" disabled>
          Select…
        </option>
        {locations.map((l) => (
          <option key={l.id}>{l.name.replace('Capri Pizza — ', '')}</option>
        ))}
      </Select>
      <Input label="Preferred date" id="iq-date" name="date" type="date" />
      <Select label="Budget" id="iq-budget" name="budget" defaultValue="">
        <option value="" disabled>
          Select…
        </option>
        {budgets.map((b) => (
          <option key={b}>{b}</option>
        ))}
      </Select>
      <div className="sm:col-span-2">
        <Textarea
          label="Tell us about your event"
          id="iq-message"
          name="message"
          rows={4}
          placeholder="Occasion, atmosphere, any special requests…"
        />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="solid">
          Send Enquiry
        </Button>
      </div>
    </form>
  );
}
