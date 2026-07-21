export default function MapEmbed({
  query,
  title,
  className,
}: {
  query: string;
  title: string;
  className?: string;
}) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  return (
    <iframe
      title={title}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className || 'h-full w-full grayscale-[0.2]'}
    />
  );
}
