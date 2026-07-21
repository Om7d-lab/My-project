'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input, Textarea, Select } from '@/components/form/Field';
import Button from '@/components/Button';

const topics = ['General enquiry', 'Feedback', 'Catering & events', 'Careers', 'Press'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-olive/30 bg-olive/5 p-10 text-center"
      >
        <h3 className="font-display text-3xl font-light text-charcoal">
          Message received.
        </h3>
        <p className="mt-3 text-espresso/70">
          Grazie for reaching out — we&apos;ll reply as soon as we can.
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
      <Input label="Full name" id="ct-name" required />
      <Input label="Email" id="ct-email" type="email" required />
      <Input label="Phone (optional)" id="ct-phone" type="tel" />
      <Select label="Topic" id="ct-topic" defaultValue="">
        <option value="" disabled>
          Select…
        </option>
        {topics.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </Select>
      <div className="sm:col-span-2">
        <Textarea label="Message" id="ct-message" rows={5} required />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="solid">
          Send Message
        </Button>
      </div>
    </form>
  );
}
