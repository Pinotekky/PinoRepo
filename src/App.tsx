import { useEffect, useState } from 'react';
import barberAtWork from './assets/barber-at-work.jpg';
import barberPattern from './assets/barber-pattern.jpg';
import barbershopSession from './assets/barbershop-session.jpg';
import beardTrim from './assets/beard-trim.jpg';
import freshCutOne from './assets/fresh-cut-01.jpg';
import kidshaircut from './assets/kids haircut.jpg';

type IconProps = { className?: string };

const ArrowRight = ({ className = '' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Chevron = ({ className = '', reverse = false }: IconProps & { reverse?: boolean }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: reverse ? 'rotate(180deg)' : undefined }}>
    <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const heroSlides = [
  {
    eyebrow: 'Precision in every detail',
    title: 'Fresh cuts,',
    italic: 'sharp confidence.',
    copy: 'Clean lines, tailored fades, and a finish made for you. Step into the chair and leave feeling your best.',
    image: barbershopSession,
    label: 'THE WAVEMAN EXPERIENCE',
  },
  {
    eyebrow: 'Cuts that speak',
    title: 'Your style,',
    italic: 'elevated.',
    copy: 'From a classic cut to a modern taper, every appointment is personal, considered, and finished with intent.',
    image: freshCutOne,
    label: 'FRESH CUTS',
  },
  {
    eyebrow: 'More than a haircut',
    title: 'Detail is',
    italic: 'everything.',
    copy: 'A calm chair, a steady hand, and craftsmanship that shows from every angle.',
    image: beardTrim,
    label: 'BEARD & DETAIL',
  },
];

const services = [
  {
    number: '01',
    name: "Men's Cut",
    type: 'Classic service',
    price: 'K30',
    details: ['Consultation', 'Precision cut', 'Clean finish'],
    image: barbershopSession,
  },
  {
    number: '02',
    name: 'Beard Detail',
    type: 'Grooming service',
    price: 'K8',
    details: ['Shape & trim', 'Crisp edges', 'Detail finish'],
    image: beardTrim,
  },
  {
    number: '03',
    name: "Children's Cut",
    type: 'Young kings',
    price: 'K15',
    details: ['Patient service', 'Age-appropriate style', 'Fresh finish'],
    image: kidshaircut,
  },
];

const menuItems = ['Home', 'Services', 'Prices', 'Contact'];

export default function App() {
  const [activeHero, setActiveHero] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  const shiftService = (direction: number) => {
    setActiveService((current) => (current + direction + services.length) % services.length);
  };

  return (
    <main id="home" className="min-h-screen overflow-hidden bg-[#090909] text-[#f7f3e9]">
      <section className="relative h-[100svh] min-h-[720px]">
        {heroSlides.map((slide, index) => (
          <div
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              activeHero === index ? 'scale-100 opacity-100' : 'pointer-events-none scale-[1.025] opacity-0'
            }`}
            key={slide.label}
          >
            <img className="h-full w-full object-cover object-center" src={slide.image} alt={slide.label.toLowerCase()} />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,.98)_0%,rgba(7,7,7,.78)_34%,rgba(7,7,7,.2)_72%,rgba(7,7,7,.45)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,7,7,.8)_0%,transparent_50%,rgba(7,7,7,.35)_100%)]" />
          </div>
        ))}

        <header className="relative z-30 flex h-24 items-center justify-between border-b border-white/10 px-6 lg:px-12">
          <a href="#home" className="flex items-center gap-3" aria-label="Waveman P The Barber home">
            <span className="brand-mark">WP</span>
            <span>
              <span className="block text-[12px] font-semibold tracking-[.27em]">WAVEMAN P</span>
              <span className="mt-1 block text-[7px] tracking-[.38em] text-[#dabb7a]">THE BARBER</span>
            </span>
          </a>
          <nav className="hidden items-center gap-9 text-[10px] font-medium tracking-[.2em] text-white/70 md:flex">
            {menuItems.slice(1).map((item) => (
              <a className="nav-link transition-colors hover:text-[#dabb7a]" href={`#${item.toLowerCase()}`} key={item}>
                {item.toUpperCase()}
              </a>
            ))}
            <a className="border border-[#c7a76b]/60 px-5 py-3 text-[#dabb7a] transition-colors hover:bg-[#c7a76b] hover:text-black" href="tel:+260772849727">
              BOOK NOW
            </a>
          </nav>
          <button
            className="flex items-center gap-3 text-[10px] font-medium tracking-[.2em] md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
            <span className="flex w-6 flex-col gap-1.5">
              <span className={`h-px bg-white transition-transform ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px bg-white transition-transform ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </header>

        <div
          className={`absolute inset-x-0 top-24 z-20 overflow-hidden bg-[#090909]/98 backdrop-blur-xl transition-[height] duration-500 md:hidden ${
            menuOpen ? 'h-[calc(100svh-6rem)]' : 'h-0'
          }`}
        >
          <div className="grid h-full content-center px-8">
            {menuItems.map((item, index) => (
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-6 border-b border-white/10 py-5 font-serif text-4xl text-white/60 transition-colors hover:text-white"
                key={item}
              >
                <span className="text-[9px] font-sans tracking-widest text-[#c7a76b]">0{index + 1}</span>
                {item}
              </a>
            ))}
            <a href="tel:+260772849727" className="gold-button mt-10 flex items-center justify-between px-6 py-5 text-[10px] tracking-[.24em]">
              CALL TO BOOK <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative z-10 flex h-[calc(100%-6rem)] items-center px-6 lg:px-12">
          <div className="max-w-4xl pb-12 md:pl-[7vw]">
            <div key={activeHero} className="hero-copy">
              <p className="mb-7 flex items-center gap-4 text-[10px] font-semibold tracking-[.32em] text-[#d3b370]">
                <span className="h-px w-9 bg-[#d3b370]" />
                {heroSlides[activeHero].eyebrow.toUpperCase()}
              </p>
              <h1 className="font-serif text-[clamp(4.2rem,8.7vw,8.7rem)] leading-[.79] tracking-[-.055em]">
                {heroSlides[activeHero].title}
                <br />
                <em className="font-light text-[#d5b97c]">{heroSlides[activeHero].italic}</em>
              </h1>
              <p className="mt-9 max-w-md text-sm font-light leading-7 text-white/60">{heroSlides[activeHero].copy}</p>
              <a href="tel:+260772849727" className="gold-button mt-9 inline-flex items-center gap-10 px-6 py-4 text-[10px] font-semibold tracking-[.24em]">
                BOOK YOUR APPOINTMENT <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 z-20 flex h-20 items-center gap-6 border-r border-t border-white/10 bg-black/25 px-6 backdrop-blur-md md:w-1/2 md:px-12">
          <span className="w-7 text-[10px] tracking-widest text-[#d3b370]">0{activeHero + 1}</span>
          <div className="flex flex-1 gap-2">
            {heroSlides.map((slide, index) => (
              <button className="relative h-5 flex-1" key={slide.label} onClick={() => setActiveHero(index)} aria-label={`Show ${slide.label}`}>
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/20" />
                <span className={`absolute left-0 top-1/2 h-px bg-[#d3b370] transition-all duration-500 ${index === activeHero ? 'w-full' : 'w-0'}`} />
              </button>
            ))}
          </div>
          <span className="text-[10px] tracking-widest text-white/35">0{heroSlides.length}</span>
        </div>
      </section>

      <section className="relative border-b border-white/10 px-6 py-28 lg:px-12 lg:py-40">
        <img src={barberPattern} alt="" className="absolute inset-y-0 right-0 h-full w-1/2 object-cover opacity-[.055]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <p className="pt-3 text-[10px] font-semibold tracking-[.3em] text-[#c9a968]">THE WAVEMAN STANDARD</p>
          <div>
            <h2 className="max-w-4xl font-serif text-5xl leading-[1.03] tracking-[-.03em] text-white/90 md:text-7xl">
              More than a service.
              <br />
              <em className="text-[#cdb276]">It&apos;s your signature.</em>
            </h2>
            <div className="mt-14 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
              <p className="max-w-sm text-sm leading-7 text-white/45">Every cut starts with listening and ends with detail. No rush, no shortcuts—just clean work that fits you.</p>
              <a href="#services" className="flex items-center justify-between border-b border-[#b99a5e]/50 pb-4 text-[10px] font-semibold tracking-[.25em] text-[#d3b370]">
                EXPLORE THE SERVICES <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#efebe1] px-6 py-24 text-[#111] lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="mb-5 text-[10px] font-bold tracking-[.3em] text-[#9b753d]">THE SERVICE MENU</p>
              <h2 className="font-serif text-5xl leading-none tracking-[-.04em] md:text-7xl">Choose your <em>look.</em></h2>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button className="carousel-control" onClick={() => shiftService(-1)} aria-label="Previous service"><Chevron reverse className="h-5 w-5" /></button>
              <button className="carousel-control" onClick={() => shiftService(1)} aria-label="Next service"><Chevron className="h-5 w-5" /></button>
            </div>
          </div>

          <div className="grid overflow-hidden border border-black/15 lg:grid-cols-[1.55fr_.85fr]">
            <div className="relative min-h-[480px] overflow-hidden bg-black md:min-h-[620px]">
              {services.map((service, index) => (
                <img
                  key={service.name}
                  src={service.image}
                  alt={service.name}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    index === activeService ? 'scale-100 opacity-90' : 'scale-105 opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
              <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] tracking-[.25em] text-white backdrop-blur-md">
                {services[activeService].type.toUpperCase()}
              </span>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <span className="font-serif text-3xl">{services[activeService].name}</span>
                <span className="font-serif text-3xl text-[#dfc17c]">{services[activeService].number}</span>
              </div>
            </div>

            <div className="flex min-h-[420px] flex-col justify-between p-8 md:p-12">
              <div key={activeService} className="car-copy">
                <span className="font-serif text-7xl text-[#b08b4b]/35">{services[activeService].number}</span>
                <h3 className="mt-8 font-serif text-4xl tracking-[-.03em]">{services[activeService].name}</h3>
                <p className="mt-3 text-xs uppercase tracking-[.2em] text-black/45">{services[activeService].type}</p>
                <div className="mt-9 border-y border-black/10 py-6">
                  {services[activeService].details.map((detail) => (
                    <div className="flex items-center gap-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.14em]" key={detail}>
                      <span className="h-px w-5 bg-[#a17e42]" /> {detail}
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex items-end justify-between">
                  <span className="text-[9px] uppercase tracking-[.2em] text-black/45">From</span>
                  <span className="font-serif text-5xl">{services[activeService].price}</span>
                </div>
              </div>
              <a href="tel:+260772849727" className="flex items-center justify-between border-b border-black pb-4 text-[10px] font-bold tracking-[.24em]">
                BOOK THIS SERVICE <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between sm:hidden">
            <span className="text-[10px] tracking-widest">0{activeService + 1} / 0{services.length}</span>
            <div className="flex gap-2">
              <button className="carousel-control" onClick={() => shiftService(-1)} aria-label="Previous service"><Chevron reverse className="h-5 w-5" /></button>
              <button className="carousel-control" onClick={() => shiftService(1)} aria-label="Next service"><Chevron className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="prices" className="relative overflow-hidden px-6 py-24 lg:px-12 lg:py-32">
        <div className="absolute inset-0 opacity-[.045]" style={{ backgroundImage: `url(${barberPattern})`, backgroundSize: '440px' }} />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="mb-5 text-[10px] font-semibold tracking-[.3em] text-[#c9a968]">PRICE LIST</p>
              <h2 className="font-serif text-5xl leading-[.95] md:text-7xl">Simple prices.<br /><em className="text-[#cdb276]">Sharp results.</em></h2>
            </div>
            <div className="border-t border-white/15">
              {[
                ["Men's cut", 'K30'],
                ["Children's cut", 'K15'],
                ['Beared shape-up and Line-up', 'K8'],
                ['Haircut with dye', 'K40'],
              ].map(([name, price], index) => (
                <div className="group flex items-center justify-between border-b border-white/15 py-6" key={name}>
                  <div className="flex items-center gap-6">
                    <span className="text-[9px] tracking-widest text-[#c9a968]">0{index + 1}</span>
                    <span className="font-serif text-2xl text-white/75 transition-colors group-hover:text-white">{name}</span>
                  </div>
                  <span className="font-serif text-3xl text-[#d5b97c]">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative min-h-[670px] overflow-hidden">
        <img src={barberAtWork} alt="Waveman P at work" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,.96)_0%,rgba(5,5,5,.76)_48%,rgba(5,5,5,.2)_100%)]" />
        <div className="relative mx-auto flex min-h-[670px] max-w-7xl items-center px-6 lg:px-12">
          <div className="max-w-2xl">
            <p className="mb-6 text-[10px] font-semibold tracking-[.3em] text-[#d3b370]">YOUR CHAIR IS WAITING</p>
            <h2 className="font-serif text-6xl leading-[.9] tracking-[-.04em] md:text-8xl">Ready for<br /><em>the refresh?</em></h2>
            <p className="mt-8 max-w-md text-sm leading-7 text-white/60">Call today to reserve your appointment with Waveman P The Barber.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="gold-button flex items-center justify-between gap-10 px-6 py-4 text-[10px] font-semibold tracking-[.24em]" href="tel:+260772849727">
                +260 772 849 727 <ArrowRight className="h-4 w-4" />
              </a>
              <a className="border border-white/20 px-6 py-4 text-center text-[10px] tracking-[.18em] text-white/65 transition-colors hover:border-white/60 hover:text-white" href="mailto:wavemanpthebarber@gmail.com">
                SEND AN EMAIL
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080808] px-6 py-12 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <a href="#home" className="flex items-center gap-3">
            <span className="brand-mark">WP</span>
            <span className="text-[12px] font-semibold tracking-[.25em]">WAVEMAN P</span>
          </a>
          <p className="text-[9px] tracking-[.2em] text-white/35">HAIRCUTS · FADES · STYLING · DETAIL</p>
          <a href="tel:+260772849727" className="text-[10px] tracking-[.2em] text-[#d3b370]">BOOK YOUR CHAIR</a>
        </div>
      </footer>
    </main>
  );
}
