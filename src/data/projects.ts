export interface Project {
  number: string;
  category: string;
  name: string;
  stack: string;
  liveUrl: string;
  images: {
    col1Top: string;
    col1Bottom: string;
    col2: string;
  };
}

const shot = (pageUrl: string) => `https://image.thum.io/get/width/1200/${pageUrl}`;

export const projects: Project[] = [
  {
    number: '01',
    category: 'Personal Project',
    name: 'Vestora',
    stack: 'Next.js · .NET Core Web API · SQL Server · SignalR',
    liveUrl: 'https://vestora-v1.vercel.app/',
    images: {
      col1Top: shot('https://vestora-v1.vercel.app/'),
      col1Bottom: shot('https://vestora-v1.vercel.app/projects'),
      col2: shot('https://vestora-v1.vercel.app/login'),
    },
  },
  {
    number: '02',
    category: 'Personal Project',
    name: 'E-Commerce Platform',
    stack: 'React / Next.js · .NET Core · SQL Server',
    liveUrl: 'https://e-commerc-swart.vercel.app/',
    images: {
      col1Top: shot('https://e-commerc-swart.vercel.app/'),
      col1Bottom: shot('https://e-commerc-swart.vercel.app/products'),
      col2: shot('https://e-commerc-swart.vercel.app/brand'),
    },
  },
  {
    number: '03',
    category: 'Personal Project',
    name: 'SocialHub',
    stack: 'React / Next.js · .NET Core · SQL Server',
    liveUrl: 'https://socialhub-app.vercel.app/',
    images: {
      col1Top: shot('https://socialhub-app.vercel.app/'),
      col1Bottom: shot('https://socialhub-app.vercel.app/'),
      col2: shot('https://socialhub-app.vercel.app/'),
    },
  },
];
