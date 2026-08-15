import { ArrowUpRight, Code2 } from 'lucide-react';
import FadeIn from './shared/FadeIn';
import ContactButton from './shared/ContactButton';
import { priceTiers, upworkUrl } from '../data/price';

export default function PriceSection() {
  const [featured, ...rest] = priceTiers;

  return (
    <section id="price" style={{ background: '#F4F2EE' }} className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-[#0C0C0C] font-black uppercase" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}>
            Price
          </h2>
          <p
            className="mt-4 max-w-xl font-light leading-relaxed"
            style={{ color: '#0C0C0C', opacity: 0.6, fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}
          >
            No fixed menu — every build gets scoped to what it actually needs, from a focused front end to a full product.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <a
            href={upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 sm:mt-16 flex flex-col gap-4 rounded-[28px] p-8 sm:p-10 md:p-12 transition-colors duration-300 hover:bg-[#1a1a1a]"
            style={{ background: '#0C0C0C' }}
          >
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#BBCCD7' }} strokeWidth={1.75} />
              <span className="uppercase tracking-widest text-xs font-medium" style={{ color: '#BBCCD7' }}>
                Most requested
              </span>
            </div>
            <h3 className="text-white font-medium uppercase" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>
              {featured.name}
            </h3>
            <p
              className="max-w-xl font-light leading-relaxed"
              style={{ color: '#D7E2EA', opacity: 0.75, fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}
            >
              {featured.description}
            </p>
            <span
              className="mt-2 inline-flex items-center gap-2 font-medium uppercase tracking-widest text-xs sm:text-sm transition-transform duration-300 group-hover:translate-x-1"
              style={{ color: '#BBCCD7' }}
            >
              Get a quote
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </span>
          </a>
        </FadeIn>

        <div className="mt-4 sm:mt-6">
          {rest.map((tier, i) => (
            <FadeIn key={tier.name} delay={0.18 + i * 0.08}>
              <a
                href={upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8 py-6"
                style={{ borderBottom: '1px solid rgba(12, 12, 12, 0.12)' }}
              >
                <h4
                  className="sm:w-64 flex-shrink-0 font-medium uppercase"
                  style={{ color: '#0C0C0C', fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}
                >
                  {tier.name}
                </h4>
                <p
                  className="flex-1 font-light"
                  style={{ color: '#0C0C0C', opacity: 0.55, fontSize: 'clamp(0.85rem, 1.3vw, 1.05rem)' }}
                >
                  {tier.description}
                </p>
                <ArrowUpRight
                  className="w-4 h-4 flex-shrink-0 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-60 group-hover:translate-x-0"
                  style={{ color: '#0C0C0C' }}
                />
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1 + rest.length * 0.08 + 0.2}>
          <div className="flex justify-center mt-16 sm:mt-20">
            <ContactButton href={upworkUrl} label="Hire Me on Upwork" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
