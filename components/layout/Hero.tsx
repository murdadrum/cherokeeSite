import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section
      aria-label="Welcome to the Cherokee Nation"
      className="relative bg-cn-forest text-cn-white overflow-hidden"
    >
      {/* Cherokee diamond pattern background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 2 L38 20 L20 38 L2 20 Z' fill='none' stroke='%23c9a84c' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-2xl">
          {/* Osiyo greeting — only appears in hero context per content rules */}
          <CherokeeText
            srLabel="Osiyo — Cherokee greeting"
            className="text-cn-gold text-2xl md:text-3xl block mb-4"
            as="p"
          >
            ᎣᏏᏲ
          </CherokeeText>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            One People,{' '}
            <span className="text-cn-gold">One Nation</span>,{' '}
            One Cherokee Family
          </h1>

          <p className="text-cn-forest-light text-lg md:text-xl mb-4 leading-relaxed">
            The Cherokee Nation is the largest federally recognized Native
            American tribe in the United States, serving more than 450,000
            citizens with a commitment to preserving our culture and building
            strong communities for the next seven generations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button asChild size="lg" variant="secondary">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="border border-cn-white/40 text-cn-white hover:bg-cn-white/10">
              <Link href="https://gadugi.cherokee.org" target="_blank" rel="noopener noreferrer">
                Gadugi Citizen Portal
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
