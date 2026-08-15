import FadeIn from './shared/FadeIn';
import ContactButton from './shared/ContactButton';
import { priceTiers, upworkUrl } from '../data/price';

export default function PriceSection() {
  return (
    <section id="price" className="bg-white mt-6 sm:mt-8 md:mt-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2
        className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Price
      </h2>

      <div className="max-w-5xl mx-auto">
        {priceTiers.map((tier, i) => (
          <FadeIn key={tier.name} delay={i * 0.1}>
            <a
              href={upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-6 md:gap-10 py-8 sm:py-10 md:py-12 transition-transform duration-300 hover:translate-x-2"
              style={{ borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }}
            >
              <span
                className="text-[#0C0C0C] font-black flex-shrink-0 transition-opacity"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)', opacity: 0.15 }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-[#0C0C0C] font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {tier.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6, color: '#0C0C0C' }}
                >
                  {tier.description}
                </p>
                <span
                  className="font-medium uppercase tracking-widest text-xs sm:text-sm opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                  style={{ color: '#B600A8' }}
                >
                  Get a quote &rarr;
                </span>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={priceTiers.length * 0.1}>
        <div className="flex justify-center mt-16 sm:mt-20">
          <ContactButton href={upworkUrl} label="Hire Me on Upwork" />
        </div>
      </FadeIn>
    </section>
  );
}
