import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import FadeIn from './shared/FadeIn';
import ContactButton from './shared/ContactButton';
import { priceTiers, upworkUrl, type PriceTier } from '../data/price';

export default function PriceSection() {
  return (
    <section
      id="price"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Price
        </h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p
          className="mx-auto mt-6 max-w-xl text-center font-light leading-relaxed"
          style={{ color: '#D7E2EA', opacity: 0.55, fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}
        >
          No fixed menu — every build gets scoped to what it actually needs, from a focused front end to a full
          product.
        </p>
      </FadeIn>

      <div className="mx-auto mt-14 max-w-5xl sm:mt-20">
        {priceTiers.map((tier, i) => (
          <PriceRow key={tier.name} tier={tier} index={i} isFirst={i === 0} />
        ))}
      </div>

      <FadeIn delay={0.2}>
        <div className="mt-16 flex justify-center sm:mt-20">
          <ContactButton href={upworkUrl} label="Hire Me on Upwork" />
        </div>
      </FadeIn>
    </section>
  );
}

const HAIRLINE = '1px solid rgba(215, 226, 234, 0.15)';

function PriceRow({ tier, index, isFirst }: { tier: PriceTier; index: number; isFirst: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  const glow = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(182, 0, 168, 0.22), rgba(118, 33, 176, 0.10) 42%, transparent 72%)`;

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleLeave = () => {
    mouseX.set(-600);
    mouseY.set(-600);
  };

  return (
    <FadeIn delay={index * 0.08}>
      <a
        ref={ref}
        href={upworkUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative block overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7]"
        style={{ borderTop: isFirst ? HAIRLINE : undefined, borderBottom: HAIRLINE }}
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glow }}
        />

        <div className="relative flex items-center gap-4 px-2 py-7 transition-transform duration-500 ease-out group-hover:translate-x-2 sm:gap-8 sm:px-5 sm:py-9 md:py-10">
          <div className="min-w-0 flex-1">
            <h3
              className="font-medium uppercase leading-tight text-[#D7E2EA]"
              style={{ fontSize: 'clamp(1.1rem, 2.6vw, 2rem)' }}
            >
              {tier.name}
            </h3>
            <p
              className="mt-1.5 font-light leading-relaxed"
              style={{ color: '#D7E2EA', opacity: 0.5, fontSize: 'clamp(0.85rem, 1.3vw, 1.05rem)' }}
            >
              {tier.description}
            </p>
          </div>

          <span
            className="flex flex-shrink-0 -translate-x-2 items-center gap-2 text-xs font-medium uppercase tracking-widest opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100"
            style={{ color: '#BBCCD7' }}
          >
            <span className="hidden sm:inline">Get a quote</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>
      </a>
    </FadeIn>
  );
}
