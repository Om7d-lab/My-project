import Link from 'next/link';
import Button from '@/components/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-charcoal text-ivory">
      <div className="container-capri text-center">
        <p className="eyebrow text-gold">404</p>
        <h1 className="mt-6 font-display text-6xl font-light sm:text-8xl">
          This page is
          <br />
          <span className="italic text-tomato">off the menu.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-ivory/70">
          The page you’re looking for doesn’t exist — but there’s plenty more to
          taste.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="solid">
            Back Home
          </Button>
          <Button href="/menu" variant="light">
            View the Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
