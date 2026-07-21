export default function Logo({ className }: { className?: string }) {
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
        style={{ flexShrink: 0 }}
      >
        <path
          d="M16 2 L28 27 A1 1 0 0 1 27 28.5 L5 28.5 A1 1 0 0 1 4 27 Z"
          fill="currentColor"
          opacity="0.12"
        />
        <path
          d="M16 2 L28 27 A1 1 0 0 1 27 28.5 L5 28.5 A1 1 0 0 1 4 27 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="none"
        />
        <circle cx="16" cy="12" r="1.6" fill="#C4342A" />
        <circle cx="12" cy="19" r="1.6" fill="#5C6B3C" />
        <circle cx="20" cy="19" r="1.6" fill="#C4342A" />
        <circle cx="16" cy="23" r="1.4" fill="#C06A3E" />
      </svg>
      <span
        className="font-display text-lg font-medium leading-none tracking-[0.02em]"
        style={{ whiteSpace: 'nowrap' }}
      >
        Capri Pizza
      </span>
    </span>
  );
}
