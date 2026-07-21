'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

type Variant = 'solid' | 'outline' | 'ghost' | 'light';

const variants: Record<Variant, string> = {
  solid: 'bg-tomato text-ivory hover:bg-tomato-deep',
  outline:
    'border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory',
  ghost: 'text-charcoal hover:text-tomato',
  light:
    'border border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal',
};

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: 'button' | 'submit';
  magnetic?: boolean;
  external?: boolean;
  'aria-label'?: string;
};

export default function Button({
  children,
  href,
  onClick,
  variant = 'solid',
  className,
  type = 'button',
  magnetic = true,
  external,
  ...rest
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent) {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    setPos({ x, y });
  }

  const base =
    'group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-medium uppercase tracking-wide2 transition-colors duration-500 ease-capri';

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.3 }}
      className={clsx(base, variants[variant], className)}
      data-cursor="hover"
    >
      {children}
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} {...rest}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} {...rest}>
      {inner}
    </button>
  );
}
