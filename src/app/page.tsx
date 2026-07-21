import Loader from '@/components/Loader';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import StorySection from '@/components/home/StorySection';
import SignatureDishes from '@/components/home/SignatureDishes';
import LocationsPreview from '@/components/home/LocationsPreview';
import InstagramGrid from '@/components/InstagramGrid';
import CtaBanner from '@/components/home/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { menuSchema } from '@/lib/schema';

export default function HomePage() {
  return (
    <>
      <Loader />
      <JsonLd data={menuSchema} />
      <Hero />
      <Marquee />
      <StorySection />
      <SignatureDishes />
      <LocationsPreview />
      <InstagramGrid />
      <CtaBanner />
    </>
  );
}
