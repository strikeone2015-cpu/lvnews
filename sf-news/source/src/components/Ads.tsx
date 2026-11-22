import { Reveal, SectionTitle } from './ui';

const ads = [
  { brand: "Cluckin' Bell", line: 'Курица, которая хрустит громче сирен', offer: 'Ведро на компанию — 12 SA$', place: 'Все рестораны города · 24/7', bg: '#E8B33A', fg: '#3A1D0B', font: 'font-display italic' },
  { brand: 'Wang Cars', line: 'Машины, которым доверяет мост', offer: 'Рассрочка 0% до конца месяца', place: 'Doherty · салон у моста', bg: '#1A1A1A', fg: '#F4EFE6', font: 'font-old tracking-[0.18em] uppercase' },
  { brand: 'Zero RC', line: 'Маленькие машинки. Большие мечты.', offer: 'Радиоуправляемый самолёт в подарок', place: 'Garcia · хобби-магазин', bg: '#5FA3A3', fg: '#0E1A24', font: 'font-mono uppercase' },
  { brand: 'Well Stacked Pizza', line: 'Пицца выше тумана', offer: 'Доставка за 30 минут или бесплатно', place: 'Доставка по всему San Fierro', bg: '#C8452B', fg: '#FFF4E0', font: 'font-display' },
  { brand: 'Burger Shot', line: 'Бургер, который попадает в цель', offer: 'Двойной Shot + кола — 8 SA$', place: 'Downtown · Juniper Hill', bg: '#F4EFE6', fg: '#1A1A1A', font: 'font-display uppercase' },
];

export default function Ads() {
  return (
    <section aria-labelledby="ads-title" className="mx-auto max-w-[1400px] px-4 md:px-8">
      <SectionTitle id="ads-title" kicker="Реклама" title="Объявления" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {ads.map((ad, i) => (
          <Reveal key={ad.brand} delay={i * 0.06}>
            <article
              data-colored
              className="lift relative flex h-full min-h-[260px] flex-col border-2 border-dashed p-5"
              style={{ background: ad.bg, color: ad.fg, borderColor: ad.fg }}
              aria-label={`Реклама: ${ad.brand}`}
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
                style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1.6px)', backgroundSize: '6px 6px' }}
                aria-hidden
              />
              <span className="relative self-start border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.25em]" style={{ borderColor: ad.fg }}>
                Реклама
              </span>
              <h3 className={`relative mt-4 text-[28px] font-black leading-none ${ad.font}`}>{ad.brand}</h3>
              <p className="relative mt-3 font-serif text-[16px] italic leading-snug">«{ad.line}»</p>
              <div className="relative mt-auto pt-5">
                <p className="border-y py-2 text-center font-sans text-[12px] font-bold uppercase tracking-wider" style={{ borderColor: ad.fg }}>
                  {ad.offer}
                </p>
                <p className="mt-2 text-center font-mono text-[9.5px] uppercase tracking-widest opacity-80">{ad.place}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
