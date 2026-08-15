import FadeIn from './shared/FadeIn';
import ContactButton from './shared/ContactButton';
import LiveProjectButton from './shared/LiveProjectButton';
import { priceTiers, upworkUrl } from '../data/price';

export default function PriceSection() {
  return (
    <section id="price" className="bg-white px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Price
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {priceTiers.map((tier, i) => (
          <FadeIn key={tier.name} delay={i * 0.1}>
            <div
              className="flex flex-col gap-4 rounded-[30px] p-6 sm:p-8 h-full"
              style={{ border: '1px solid rgba(12, 12, 12, 0.15)' }}
            >
              <h3 className="text-[#0C0C0C] font-medium uppercase text-lg sm:text-xl">{tier.name}</h3>
              <p className="font-light leading-relaxed" style={{ opacity: 0.6, color: '#0C0C0C' }}>
                {tier.description}
              </p>
              <div className="mt-auto pt-2">
                <LiveProjectButton href={upworkUrl} label="Get a Quote" variant="dark" />
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div className="flex justify-center mt-16 sm:mt-20">
        <ContactButton href={upworkUrl} label="Hire Me on Upwork" />
      </div>
    </section>
  );
}
