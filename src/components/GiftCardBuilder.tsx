'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input, Textarea } from '@/components/form/Field';
import Button from '@/components/Button';
import Logo from '@/components/Logo';

const amounts = [100, 250, 500];

export default function GiftCardBuilder() {
  const [amount, setAmount] = useState(250);
  const [custom, setCustom] = useState('');
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const value = custom ? Number(custom) : amount;

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      {/* Live preview */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative aspect-[16/10] overflow-hidden bg-charcoal p-8 text-ivory shadow-2xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_80%_0%,#3a2c22_0%,#1a1613_60%)]" />
          <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-gold/40" />
          <div className="absolute right-10 top-10 h-16 w-16 rounded-full border border-tomato/40" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="text-ivory">
              <Logo />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-luxe text-gold">
                Digital Gift Card
              </p>
              <p className="mt-2 font-display text-5xl font-light">
                AED {value || 0}
              </p>
              <div className="mt-4 flex justify-between text-xs text-ivory/60">
                <span>To: {to || '—'}</span>
                <span>From: {from || '—'}</span>
              </div>
              {message && (
                <p className="mt-3 max-w-xs font-display text-sm italic text-ivory/80">
                  “{message}”
                </p>
              )}
            </div>
          </div>
        </motion.div>
        <p className="mt-4 text-sm leading-relaxed text-espresso/60">
          A little taste of Italy, delivered by email and ready to redeem at any
          Capri Pizza kitchen.
        </p>
      </div>

      {/* Builder */}
      {sent ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-center border border-olive/30 bg-olive/5 p-10 text-center"
        >
          <h3 className="font-display text-3xl font-light text-charcoal">
            On its way.
          </h3>
          <p className="mt-3 text-espresso/70">
            Your AED {value} gift card for {to || 'your recipient'} is ready.
            We&apos;ll email the delivery details shortly.
          </p>
          <div className="mt-6 self-center">
            <Button onClick={() => setSent(false)} variant="outline">
              Create Another
            </Button>
          </div>
        </motion.div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-8"
        >
          <fieldset>
            <legend className="text-[11px] uppercase tracking-wide2 text-espresso/60">
              Choose an amount
            </legend>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {amounts.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setAmount(a);
                    setCustom('');
                  }}
                  className={`border py-4 font-display text-xl transition-colors ${
                    !custom && amount === a
                      ? 'border-tomato bg-tomato/5 text-tomato'
                      : 'border-charcoal/15 text-espresso/70 hover:border-charcoal/40'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <Input
                label="Custom amount (AED)"
                id="gc-custom"
                type="number"
                min={50}
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="Enter your own amount"
              />
            </div>
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              label="Recipient name"
              id="gc-to"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Who is it for?"
              required
            />
            <Input
              label="Your name"
              id="gc-from"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="From"
              required
            />
          </div>
          <Input
            label="Recipient email"
            id="gc-email"
            type="email"
            placeholder="they@email.com"
            required
          />
          <Textarea
            label="Personal message"
            id="gc-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 120))}
            placeholder="Add a note (optional)"
          />

          <Button type="submit" variant="solid">
            Send Gift Card — AED {value || 0}
          </Button>
        </form>
      )}
    </div>
  );
}
