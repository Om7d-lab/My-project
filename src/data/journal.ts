export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  body: string[];
};

// Editorial journal. Images reuse Capri's own food photography.
const IMG =
  'https://storage.cdneu.syrve.com/syrveweb/syrveweb/capri-pizza/4620/3325/images/items';

export const posts: Post[] = [
  {
    slug: 'the-art-of-italian-pizza',
    title: 'The Art of Italian Pizza',
    excerpt:
      'Why the simplest pizza is the hardest to master — and how restraint became our signature.',
    category: 'Craft',
    readTime: '5 min',
    date: '2026-06-02',
    image: `${IMG}/19a20ab02ba89abab5cc6a0cf5b07c5d.JPEG`,
    body: [
      'There is a particular kind of confidence in a Margherita. No place to hide, no clever topping to distract — just dough, tomato, cheese and basil, each one exposed. It is the dish we judge ourselves by.',
      'Great pizza is a conversation between time and heat. The dough is proofed slowly, so the flavour has somewhere to go. The oven is fierce and brief, so the crust blisters without drying. Everything else is patience.',
      'At Capri, we treat simplicity as a discipline rather than a shortcut. Fewer ingredients means every one has to earn its place — and that is exactly the point.',
    ],
  },
  {
    slug: 'the-perfect-pizza-dough',
    title: 'The Perfect Pizza Dough',
    excerpt:
      'Flour, water, salt, yeast, time. The five ingredients behind a crust that sings.',
    category: 'Kitchen',
    readTime: '6 min',
    date: '2026-05-18',
    image: `${IMG}/64ca82b6db9cbc5915ad6d5c73a37e33.JPEG`,
    body: [
      'A dough is alive. It responds to the room, to the season, to how it was handled that morning. The best crusts are not made to a stopwatch but to a feel.',
      'We proof ours slowly and cold, letting the flavour develop into something deeper than bread — a little sweet, a little tangy, with an open, airy crumb once it hits the oven.',
      'The reward is that first bite: crisp at the edge, tender in the middle, with a char that carries the whole thing.',
    ],
  },
  {
    slug: 'italian-ingredients',
    title: 'Italian Ingredients, UAE Roots',
    excerpt:
      'How we bring the flavours of Italy to the neighbourhoods of the Emirates.',
    category: 'Ingredients',
    readTime: '4 min',
    date: '2026-04-27',
    image: `${IMG}/4adca2bfcd79ce304c48858b63d54652.JPEG`,
    body: [
      'Good cooking begins long before the kitchen. It begins with a tomato that tastes like a tomato, cheese that pulls into soft ribbons, and basil picked for its scent.',
      'We source with intent — Italian in spirit, thoughtful in practice — and let the produce lead. When the ingredients are honest, the cooking can be simple.',
      'That philosophy is the through-line of our whole menu, from a two-ingredient dip to our most decadent truffle pie.',
    ],
  },
  {
    slug: 'pizza-pairings',
    title: 'Pizza Pairings',
    excerpt:
      'From house lemonade to a bright pomodoro pasta — how to build the perfect Capri table.',
    category: 'Table',
    readTime: '3 min',
    date: '2026-04-05',
    image: `${IMG}/a66a75dbd7c3da60439b4927613342ef.JPEG`,
    body: [
      'A meal at Capri is meant to be shared, so we build our menu for the middle of the table. Start with bruschetta and burrata, let a couple of pizzas anchor the spread, and finish with tiramisu.',
      'Our Capri Lemonade cuts through the richness of a truffle pie, while an Exotic Lychee cooler plays beautifully against something spicy.',
      'There are no rules — only the pleasure of a table full of things worth reaching for.',
    ],
  },
  {
    slug: 'behind-the-kitchen',
    title: 'Behind the Kitchen',
    excerpt: 'A morning with the team that shapes every base by hand.',
    category: 'People',
    readTime: '5 min',
    date: '2026-03-14',
    image: `${IMG}/19a20ab02ba89abab5cc6a0cf5b07c5d.JPEG`,
    body: [
      'Before the doors open, the kitchen is already warm. Dough is portioned, sauces are tasted, and the oven is brought up to temperature with the care of tuning an instrument.',
      'It is unglamorous, repetitive work — and it is where the magic actually lives. Consistency is not an accident; it is a hundred small decisions made the same way, every day.',
      'When you taste a Capri pizza, you are tasting that discipline.',
    ],
  },
  {
    slug: 'new-menu-releases',
    title: 'New on the Menu',
    excerpt:
      'The dishes we could not stop making — and the ones we are testing next.',
    category: 'News',
    readTime: '3 min',
    date: '2026-02-20',
    image: `${IMG}/4adca2bfcd79ce304c48858b63d54652.JPEG`,
    body: [
      'A menu should never sit still. We are always testing, tweaking and occasionally throwing things out entirely.',
      'Recent favourites have leaned into contrast — sweet peppers against creamy burrata, chili honey over spicy salami, truffle balanced by fresh mushroom.',
      'Keep an eye on this page — and on our tables — for what comes next.',
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
