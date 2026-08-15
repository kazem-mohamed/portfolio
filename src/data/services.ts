export interface Service {
  number: string;
  name: string;
  description: string;
}

export const services: Service[] = [
  {
    number: '01',
    name: 'Frontend Development',
    description:
      'Building responsive, fast interfaces with React, Next.js, and TypeScript — clean component architecture, Tailwind styling, and attention to real user experience.',
  },
  {
    number: '02',
    name: 'Backend & API Development',
    description:
      'Designing and building RESTful APIs with .NET Core and ASP.NET Core (MVC & Web API), covering authentication, authorization, and business logic end-to-end.',
  },
  {
    number: '03',
    name: 'Database Design',
    description:
      'Structuring relational databases in SQL Server with Entity Framework Core — normalized schemas, optimized queries, and data that scales with the product.',
  },
  {
    number: '04',
    name: 'Full-Stack Architecture',
    description:
      "Connecting frontend, backend, and database into one coherent system — real-time features with SignalR, clean integration, and code that's easy to maintain.",
  },
  {
    number: '05',
    name: 'UI/UX & Responsive Design',
    description:
      "Translating ideas into interfaces that work everywhere — mobile-first layouts, accessible components, and design that doesn't get in the way of the product.",
  },
  {
    number: '06',
    name: 'Workflow & Collaboration',
    description:
      'Working the way real teams do — Git & GitHub for version control, Postman for API testing, and an agile, iterative process from first commit to shipped feature.',
  },
];
