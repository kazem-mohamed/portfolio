import Navbar from './Navbar';
import FadeIn from './shared/FadeIn';
import Magnet from './shared/Magnet';
import ContactButton from './shared/ContactButton';
import heroPlaceholder from '../assets/hero-placeholder.svg';
import { linkedinUrl } from '../data/links';

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      <Navbar />

      <div className="relative z-0 overflow-hidden w-full mt-8 sm:mt-6 md:mt-4">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-nowrap w-full text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14vw]">
            Hi, i&apos;m kazem
          </h1>
        </FadeIn>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]">
        <Magnet padding={150} strength={3}>
          <FadeIn delay={0.6} y={30}>
            <img src={heroPlaceholder} alt="Kazem Mohamed" className="w-full h-auto" />
          </FadeIn>
        </Magnet>
      </div>

      <div className="relative z-20 mt-auto flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a full-stack developer driven by building complete, reliable products end to end
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton href={linkedinUrl} />
        </FadeIn>
      </div>
    </section>
  );
}
