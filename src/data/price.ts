export interface PriceTier {
  name: string;
  description: string;
}

export const priceTiers: PriceTier[] = [
  {
    name: 'Landing Page / Frontend Only',
    description: 'Quick, focused React or Next.js front-end builds.',
  },
  {
    name: 'Full-Stack Web App',
    description: 'A complete product: UI, API, and database, end-to-end.',
  },
  {
    name: 'E-Commerce Platform',
    description: 'Catalog, cart, checkout, and payment integration.',
  },
  {
    name: 'API / Backend Integration',
    description: ".NET Core APIs, auth, and third-party integrations for an existing product.",
  },
];

export const upworkUrl = 'https://www.upwork.com/freelancers/~01dab621dc48f8852e';
