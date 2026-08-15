import FadeIn from './shared/FadeIn';
import { linkedinUrl } from '../data/links';

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const linkClass =
  'text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70';

export default function Navbar() {
  return (
    <FadeIn as="nav" delay={0} y={-20} className="relative z-30 flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
      <button onClick={() => scrollTo('about')} className={linkClass}>
        About
      </button>
      <button onClick={() => scrollTo('price')} className={linkClass}>
        Price
      </button>
      <button onClick={() => scrollTo('projects')} className={linkClass}>
        Projects
      </button>
      <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        Contact
      </a>
    </FadeIn>
  );
}
