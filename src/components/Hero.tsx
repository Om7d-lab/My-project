'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import HeroParticles from '@/components/HeroParticles';
import Button from '@/components/Button';
import { signatureDishes } from '@/data/menu';

// Use a real pizza photograph for the rotating hero centrepiece.
const heroPizza =
  signatureDishes.find((d) => d.id === 'pizza-margherita')?.image ??
  signatureDishes[0]?.image ??
  '';

const words = ['A', 'Taste', 'of', 'Italy,'];
const words2 = ['Crafted', 'for', 'the', 'Moment.'];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const pizzaRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const pizzaScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.25]);
  const pizzaY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-charcoal text-ivory"
    >
      {/* Ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_10%,#3a2c22_0%,#1a1613_55%,#120f0c_100%)]" />
      <HeroParticles />

      {/* Rotating pizza */}
      <motion.div
        style={{ rotate: pizzaRotate, scale: pizzaScale, y: pizzaY }}
        className="absolute left-1/2 top-1/2 z-0 aspect-square w-[92vw] max-w-[720px] -translate-x-1/2 -translate-y-1/2 sm:w-[70vw]"
        aria-hidden
      >
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 90, ease: 'linear', repeat: Infinity }}
          className="relative h-full w-full"
        >
          {heroPizza && (
            <Image
              src={heroPizza}
              alt=""
              fill
              priority
              sizes="720px"
              className="rounded-full object-cover shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            />
          )}
          <div className="absolute inset-0 rounded-full ring-1 ring-ivory/10" />
        </motion.div>
        {/* Soft steam glow above pizza */}
        <div className="absolute inset-x-0 -top-10 mx-auto h-40 w-2/3 rounded-full bg-ivory/5 blur-3xl" />
      </motion.div>

      {/* Vignette so text is readable over pizza */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(80%_80%_at_50%_50%,rgba(18,15,12,0.35)_0%,rgba(18,15,12,0.85)_100%)]" />

      {/* Copy */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="container-capri relative z-10 flex min-h-[100svh] flex-col items-center justify-center pt-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-[11px] uppercase tracking-luxe text-gold"
        >
          Capri Pizza · Italian Restaurant · UAE
        </motion.p>

        <h1 className="display-hero mt-6 text-[15vw] leading-[0.92] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
          <span className="block overflow-hidden">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden text-tomato">
            {words2.map((w, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.8 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="mr-[0.22em] inline-block italic"
                style={{ fontVariationSettings: '"opsz" 140' }}
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="mt-8 max-w-md text-sm leading-relaxed text-ivory/70 sm:text-base"
        >
          Handmade with passion. Inspired by Italy. Made to be remembered.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/menu" variant="solid">
            Explore the Menu
          </Button>
          <Button href="/locations" variant="light">
            Find Your Capri
          </Button>
          <Button href="/reservations" variant="ghost" className="text-ivory hover:text-gold">
            Book a Table
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <Link
          href="#story"
          className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-luxe text-ivory/50"
        >
          Scroll
          <motion.span
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-8 w-px bg-ivory/30"
          />
        </Link>
      </motion.div>
    </section>
  );
}
