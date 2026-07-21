import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Chapter from '@/components/story/Chapter';
import CtaBanner from '@/components/home/CtaBanner';
import { allDishes } from '@/data/menu';

export const metadata: Metadata = {
  title: 'Our Story — Italian Soul, Reimagined',
  description:
    'The story behind Capri Pizza — our beginning, our ingredients, our craft and the experience we build across the UAE.',
  alternates: { canonical: '/our-story' },
};

const pick = (id: string) =>
  allDishes.find((d) => d.id === id)?.image || allDishes.find((d) => d.image)!.image!;

const chapters = [
  {
    index: '01',
    eyebrow: 'The Beginning',
    title: 'A simple act of hospitality.',
    image: pick('pizza-margherita'),
    body: [
      'Capri Pizza began with a simple belief — that a great pizza is a small act of hospitality, something made to be shared.',
      'No grand mythology, no invented history. Just a serious respect for dough, fire and the people around the table.',
    ],
  },
  {
    index: '02',
    eyebrow: 'The Ingredients',
    title: 'Honest produce, chosen with care.',
    image: pick('tomato-burrata-bruschetta'),
    body: [
      'Good cooking begins long before the kitchen — with a tomato that tastes like a tomato and cheese that pulls into soft ribbons.',
      'Italian in spirit, thoughtful in practice. When the ingredients are honest, the cooking can stay simple.',
    ],
    flip: true,
  },
  {
    index: '03',
    eyebrow: 'The Craft',
    title: 'Time is the secret ingredient.',
    image: pick('pizza-truffle'),
    body: [
      'Our dough is proofed slowly and cold, so the flavour has somewhere to go — a little sweet, a little tangy, with an open crumb.',
      'The oven is fierce and brief. It blisters the crust without drying it, giving every base its character.',
    ],
  },
  {
    index: '04',
    eyebrow: 'The Kitchen',
    title: 'Consistency is a hundred small decisions.',
    image: pick('spaghetti-bolognese'),
    body: [
      'Before the doors open, the kitchen is already warm. Dough is portioned, sauces are tasted, the oven is tuned like an instrument.',
      'It is unglamorous, repetitive work — and it is exactly where the magic lives.',
    ],
    flip: true,
  },
  {
    index: '05',
    eyebrow: 'The Experience',
    title: 'Made to be remembered.',
    image: pick('pizza-spicy-burroni'),
    body: [
      'A meal at Capri is built for the middle of the table — bruschetta to start, a couple of pizzas to anchor, tiramisu to finish.',
      'From Ajman to Abu Dhabi, every kitchen carries the same promise: made by hand, made with passion, made to be remembered.',
    ],
  },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title={
          <>
            Italian soul,
            <br />
            reimagined for the UAE.
          </>
        }
        intro="Five chapters on how a pizza becomes a Capri pizza — and why every detail matters."
      />
      {chapters.map((c) => (
        <Chapter key={c.index} {...c} />
      ))}
      <CtaBanner />
    </>
  );
}
