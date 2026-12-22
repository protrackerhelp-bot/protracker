import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Navigation,
  Camera,
  CheckCircle2,
  Play,
} from 'lucide-react';

interface HeroSlide {
  id: string;
  pillLabel: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  isCutout?: boolean;
  cardTitleLine1: string;
  cardTitleLine2: string;
  ctaLabel: string;
  ctaTo: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'car-tracker',
    pillLabel: 'Car Tracker',
    badge: 'CAR GPS TRACKER',
    titleLine1: 'Precision Tracking',
    titleLine2: 'For Your Vehicle',
    subtitle:
      'Live GPS location, voice listening, remote control auto stop & restart engine, and full app & SIM monitoring—starting at ₦100,000 within PH.',
    image: '/images/hero-tracker.jpg',
    imageAlt: 'Protracker GPS car tracker hardware and live mobile map app',
    isCutout: true,
    cardTitleLine1: 'From ₦100,000 (PH).',
    cardTitleLine2: 'Track in Real Time.',
    ctaLabel: 'View Packages',
    ctaTo: '/pricing',
  },
  {
    id: 'cctv-camera',
    pillLabel: 'CCTV Camera',
    badge: 'CCTV SURVEILLANCE',
    titleLine1: 'Intelligent Vision',
    titleLine2: 'For Your Property',
    subtitle:
      'Indoor and outdoor HD & 4K CCTV camera installations for homes, offices, and commercial sites—backed by Majestic Services & Technical Support.',
    image: '/images/hero-cctv.jpg',
    imageAlt: 'Protracker CCTV security camera system',
    cardTitleLine1: 'See Every Angle.',
    cardTitleLine2: 'Secure Every Space.',
    ctaLabel: 'Contact for Price',
    ctaTo: '/contact',
  },
  {
    id: 'electric-fence',
    pillLabel: 'Electric Fence',
    badge: 'PERIMETER SECURITY',
    titleLine1: 'High-Voltage',
    titleLine2: 'Electric Fencing',
    subtitle:
      'Heavy-duty perimeter electric fencing with warning signage and intrusion alarms to protect residential compounds and commercial properties.',
    image: '/images/electric-fence.jpg',
    imageAlt: 'Protracker perimeter electric fence installation',
    cardTitleLine1: 'Strong Perimeter.',
    cardTitleLine2: '24/7 Deterrence.',
    ctaLabel: 'Contact for Price',
    ctaTo: '/contact',
  },
  {
    id: 'smart-door',
    pillLabel: 'Smart Keys',
    badge: 'SMART DOOR KEYS',
    titleLine1: 'Keyless Smart',
    titleLine2: 'Door Access',
    subtitle:
      'Modern biometric, PIN keypad, and smart digital door locks engineered for effortless, secure entry without traditional keys.',
    image: '/images/smart-door.jpg',
    imageAlt: 'Protracker smart door key and digital keypad',
    cardTitleLine1: 'Keyless Entry.',
    cardTitleLine2: 'Total Access Control.',
    ctaLabel: 'Contact for Price',
    ctaTo: '/contact',
  },
  {
    id: 'solar-inverter',
    pillLabel: 'Solar & Inverters',
    badge: 'SOLAR & INVERTERS',
    titleLine1: 'Uninterrupted',
    titleLine2: 'Solar & Inverter Power',
    subtitle:
      'High-efficiency solar panels and hybrid inverter installations to keep your home, office, CCTV, and security systems running 24/7.',
    image: '/images/hero-solar.jpg',
    imageAlt: 'Protracker solar panels and inverter backup system',
    isCutout: true,
    cardTitleLine1: 'Clean Solar Energy.',
    cardTitleLine2: 'Zero Blackouts.',
    ctaLabel: 'Contact for Price',
    ctaTo: '/contact',
  },
];

const BENTO_HIGHLIGHTS = [
  {
    icon: Navigation,
    line1: 'Live GPS & Voice',
    line2: 'App & SIM Monitoring',
  },
  {
    icon: ShieldCheck,
    line1: 'Engine Stop & Restart',
    line2: 'Geo-Fencing & Gas Alert',
  },
  {
    icon: Camera,
    line1: 'CCTV, Fence & Solar',
    line2: 'Smart Door Keys',
  },
];

const SOLUTIONS = [
  {
    num: '01',
    tag: 'CAR TRACKER • FROM ₦100K',
    title: 'Live Location, Voice Listening & Engine Stop/Restart',
    image: '/images/hero-tracker.jpg',
    isCutout: true,
    to: '/pricing',
  },
  {
    num: '02',
    tag: 'CCTV CAMERA • CONTACT FOR PRICE',
    title: 'HD & 4K Indoor/Outdoor Surveillance Cameras',
    image: '/images/bento-cctv.jpg',
    to: '/contact',
  },
  {
    num: '03',
    tag: 'ELECTRIC FENCE • CONTACT FOR PRICE',
    title: 'High-Voltage Perimeter Security & Intrusion Alarm',
    image: '/images/electric-fence.jpg',
    to: '/contact',
  },
  {
    num: '04',
    tag: 'SMART DOOR KEYS • CONTACT FOR PRICE',
    title: 'Biometric, PIN & Remote Smart Door Lock Access',
    image: '/images/smart-door.jpg',
    to: '/contact',
  },
  {
    num: '05',
    tag: 'SOLAR & INVERTERS • CONTACT FOR PRICE',
    title: 'Reliable Solar Panels & Inverter Backup Systems',
    image: '/images/solar-inverter.jpg',
    to: '/contact',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '"Trusted by car owners and fleet managers across Port Harcourt. Protracker and Majestic Services installed our trackers with live location, voice listening, and instant engine stop control."',
    author: 'Chinedu Okafor',
    role: 'Fleet Operations Director, Port Harcourt',
    image: '/images/bento-gps.jpg',
    previewImage: '/images/hero-tracker.jpg',
  },
  {
    quote:
      '"From our CCTV cameras and electric fence to our smart door locks and solar inverter backup, Majestic Services & Technical Support delivered clean, reliable installation."',
    author: 'Amina Bello',
    role: 'Property & Facility Manager, GRA Phase 2',
    image: '/images/hero-cctv.jpg',
    previewImage: '/images/solar-inverter.jpg',
  },
];

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [bentoIndex, setBentoIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeSpecTab, setActiveSpecTab] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (isHeroPaused) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isHeroPaused]);

  const currentSlide = HERO_SLIDES[heroIndex];
  const currentBento = BENTO_HIGHLIGHTS[bentoIndex];
  const currentTestimonial = TESTIMONIALS[testimonialIndex];
  const BentoIcon = currentBento.icon;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* ==================== 1. HERO SECTION (CAR TRACKER + CCTV SLIDER) ==================== */}
      <section
        className="relative bg-[#F4F5F7] pt-8 pb-16 sm:pt-12 sm:pb-24"
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Top Row: Left Eyebrow + Arrow | Right Large Headline + Subtitle */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#6B7280] uppercase">
                  {currentSlide.badge}
                </span>
                <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-white p-1.5 ring-1 ring-black/5 w-fit">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                        heroIndex === idx
                          ? 'bg-[#1254D8] text-white'
                          : 'text-[#6B7280] hover:text-[#111214]'
                      }`}
                    >
                      {slide.pillLabel}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/pricing"
                aria-label="Explore solutions"
                className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#111214] transition-all hover:border-[#1254D8] hover:bg-[#1254D8] hover:text-white"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="md:col-span-7" key={currentSlide.id}>
              <h1 className="animate-fade-slide text-4xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#111214] sm:text-5xl lg:text-[56px]">
                {currentSlide.titleLine1}
                <br />
                {currentSlide.titleLine2}
              </h1>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                {currentSlide.subtitle}
              </p>
            </div>
          </div>

          {/* Centerpiece Studio Visual + Floating Royal Blue CTA Card */}
          <div className="relative mt-8 sm:mt-10">
            <div className="relative overflow-hidden rounded-[28px] bg-[#ECEEF2]  ring-1 ring-black/5">
              <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden flex items-center justify-center bg-[#ECEEF2]">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  className={
                    currentSlide.isCutout
                      ? 'h-full w-full object-contain p-6 sm:p-10 mix-blend-multiply transition-all duration-700'
                      : 'h-full w-full object-cover object-center transition-all duration-700'
                  }
                />
              </div>

              {/* Floating Royal Blue CTA Card (Bottom-Left) matching reference */}
              <div className="sm:absolute sm:bottom-6 sm:left-6 z-10 m-4 sm:m-0 max-w-[270px] rounded-2xl bg-[#1254D8] p-5 text-white shadow-xl animate-float-slow">
                <p className="text-base font-bold leading-snug tracking-tight">
                  {currentSlide.cardTitleLine1}
                  <br />
                  {currentSlide.cardTitleLine2}
                </p>
                <Link
                  to={currentSlide.ctaTo}
                  className="mt-4 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-xs font-bold text-[#111214] transition-transform hover:scale-[1.02]"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1254D8] text-white">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>

              {/* Bottom-Right Slide Switcher */}
              <div className="absolute right-5 bottom-5 z-10 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur-md ring-1 ring-black/10">
                <button
                  type="button"
                  onClick={() =>
                    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#111214] hover:bg-[#F4F5F7]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="text-[11px] font-bold tracking-wider text-[#111214]">
                  0{heroIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1254D8] text-white hover:bg-[#0F46B8]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. SPLIT BENTO SECTION ==================== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Heading + 2-card sub-grid */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8]" />
                  <span>BUILT FOR RELIABILITY</span>
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] leading-[1.12] text-[#111214] sm:text-4xl">
                  <span className="text-[#9CA3AF]">Your Assets Deserve</span>
                  <br />
                  More Than Basic Alerts.
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Left Photo Card */}
                <div className="overflow-hidden rounded-2xl bg-[#F4F5F7] aspect-[4/3]">
                  <img
                    src="/images/bento-gps.jpg"
                    alt="Protracker GPS hardware and mobile route tracking"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Right Interactive Spec Card */}
                <div className="flex flex-col justify-between rounded-2xl bg-[#F4F5F7] p-5 ring-1 ring-black/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setBentoIndex(
                            (prev) => (prev - 1 + BENTO_HIGHLIGHTS.length) % BENTO_HIGHLIGHTS.length
                          )
                        }
                        aria-label="Previous highlight"
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#111214] ring-1 ring-black/10 hover:bg-[#1254D8] hover:text-white transition-colors"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setBentoIndex((prev) => (prev + 1) % BENTO_HIGHLIGHTS.length)
                        }
                        aria-label="Next highlight"
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1254D8] text-white hover:bg-[#0F46B8] transition-colors"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-[11px] font-bold text-[#9CA3AF]">
                      0{bentoIndex + 1}
                    </span>
                  </div>

                  <div className="mt-8">
                    <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1254D8] shadow-xs">
                      <BentoIcon className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-bold text-[#111214]">{currentBento.line1}</p>
                    <p className="text-sm font-bold text-[#6B7280]">{currentBento.line2}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Tall Feature Card */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[380px] overflow-hidden rounded-[24px] bg-[#141517]">
                <img
                  src="/images/bento-cctv.jpg"
                  alt="Protracker 4K CCTV camera installation"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                  <h3 className="text-xl font-bold leading-snug sm:text-2xl">
                    Smart Protection, Thoughtful
                    <br />
                    Monitoring for Every Asset
                  </h3>
                  <Link
                    to="/contact"
                    className="mt-5 flex w-full max-w-sm items-center justify-between rounded-full bg-white py-2 pr-2 pl-5 text-xs font-bold text-[#111214] transition-transform hover:scale-[1.01]"
                  >
                    <span>Book an Installation</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1254D8] text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== 3. SERVICES / SOLUTIONS GRID ==================== */}
      <section className="bg-[#F4F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Header Row */}
          <Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8]" />
                <span>OUR SOLUTIONS</span>
              </div>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] leading-[1.12] text-[#111214] sm:text-4xl">
                Security That Goes
                <br />
                Beyond the Surface.
              </h2>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                We offer all types of security &amp; power services: Car Trackers, CCTV Cameras,
                Electric Fences, Smart Door Keys, and Solar &amp; Inverters—backed by Majestic
                Services &amp; Technical Support (08062386009).
              </p>
            </div>
          </div>
          </Reveal>

          {/* Security Services Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 80} className="h-full">
                <Link
                  to={item.to}
                  className="group flex h-full flex-col justify-between rounded-[22px] bg-white p-4 shadow-xs ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md"
                >
                <div className="relative overflow-hidden rounded-2xl bg-[#F4F5F7] aspect-[16/11]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      'isCutout' in item && item.isCutout
                        ? 'object-contain p-3 mix-blend-multiply'
                        : 'object-cover'
                    }`}
                  />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111214] shadow-xs backdrop-blur-sm transition-colors group-hover:bg-[#1254D8] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-4 px-1 pb-1">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#9CA3AF] uppercase">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 text-sm font-bold leading-snug text-[#111214]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-xl font-extrabold tracking-tight text-[#D1D5DB] group-hover:text-[#1254D8] transition-colors">
                    {item.num}
                  </span>
                </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. DARK STANDARD SECTION ==================== */}
      <section className="relative bg-[#141517] py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            {/* Top Row */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] leading-[1.12] sm:text-4xl">
              Protection Is Not an Extra.
              <br />
              It&apos;s Our Standard.
            </h2>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-white/60 uppercase">
              <span className="h-2 w-2 rounded-full bg-[#1254D8]" />
              24/7 LIVE OPS
            </span>
          </div>

          {/* Center Arch/Wide Visual + Overlapping Stat Card */}
          <div className="relative mt-10">
            <div className="relative overflow-hidden rounded-[32px] bg-[#1D1F23] ring-1 ring-white/10">
              <div className="aspect-[16/8] min-h-[280px] w-full">
                <img
                  src="/images/bento-gps.jpg"
                  alt="Protracker GPS hardware and telemetry"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/80 via-transparent to-transparent" />
              </div>

              {/* Floating Stat Top-Right */}
              <div className="absolute top-6 right-6 sm:top-10 sm:right-10 text-right">
                <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  50k+ Protected
                </p>
                <p className="text-xs text-white/70">Vehicles &amp; CCTV Nodes</p>
              </div>
            </div>

            {/* Bottom Row: Overlapping White Stat Card + Right Caption */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-5 md:-mt-20 relative z-10 rounded-2xl bg-white p-5 text-[#111214] shadow-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-3xl font-extrabold tracking-tight">99.8%</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#6B7280]">
                      Uptime &amp; Recovery Accuracy
                    </p>
                  </div>
                  <img
                    src="/images/bento-gps.jpg"
                    alt="Telemetry unit"
                    className="h-11 w-16 rounded-lg object-cover"
                  />
                </div>
                {/* Blue vertical bar chart meter matching reference */}
                <div className="mt-5 flex items-end gap-1.5 h-8">
                  {Array.from({ length: 18 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-1.5 rounded-full ${
                        idx < 14 ? 'bg-[#1254D8]' : 'bg-[#E5E7EB]'
                      }`}
                      style={{ height: `${55 + ((idx * 13) % 45)}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="md:col-span-7 flex items-center justify-between md:justify-end gap-6 pt-2">
                <p className="text-sm font-semibold text-white/85">
                  Monitoring that focuses on
                  <br />
                  every critical detail.
                </p>
                <Link
                  to="/pricing"
                  aria-label="View pricing plans"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#1254D8] hover:bg-[#1254D8] transition-colors"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== 5. TESTIMONIAL & FEATURE SPLIT ==================== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div>
                <blockquote className="text-xl font-bold leading-relaxed tracking-tight text-[#111214] sm:text-2xl">
                  {currentTestimonial.quote}
                </blockquote>

                {/* 3 Feature Spec Tabs */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {['LIVE LOCATION & VOICE', 'ENGINE STOP / RESTART', 'CCTV, FENCE & SOLAR'].map((tab, i) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveSpecTab(i)}
                      className={`rounded-full px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase transition-colors ${
                        activeSpecTab === i
                          ? 'bg-[#1254D8] text-white'
                          : 'bg-[#F4F5F7] text-[#6B7280] hover:text-[#111214]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Preview + Switcher */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="relative overflow-hidden rounded-2xl bg-[#F4F5F7] w-full max-w-[260px] aspect-[16/10]">
                  <img
                    src={currentTestimonial.previewImage}
                    alt="Protracker hardware preview"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1254D8] shadow-md">
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIndex(
                        (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    aria-label="Previous testimonial"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-[#111214] hover:bg-[#111214] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                    }
                    aria-label="Next testimonial"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1254D8] text-white hover:bg-[#0F46B8] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Tall Portrait / Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[360px] overflow-hidden rounded-[24px] bg-[#141517]">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.author}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute right-6 bottom-6 text-right text-white">
                  <p className="text-base font-bold">{currentTestimonial.author}</p>
                  <p className="text-xs text-white/75">{currentTestimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== 6. BRAND STRIP & SUBSCRIBE BANNER ==================== */}
      <section className="bg-[#F4F5F7] pt-10">
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-black/5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F4F5F7] p-2 ring-1 ring-black/5">
                  <img
                    src="/images/protracker-icon.jpg"
                    alt="Protracker shield emblem"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#1254D8] uppercase">
                    PROTRACKER
                  </span>
                  <p className="mt-0.5 text-sm font-bold leading-snug text-[#111214]">
                    Better Security, Crafted with Precision, Step by Step.
                  </p>
                </div>
              </div>

            <div className="flex flex-col items-start gap-4 sm:items-end">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-[#1254D8]" />
                <span className="h-5 w-5 rounded-full bg-[#F4F5F7] ring-1 ring-black/10" />
                <span className="h-5 w-5 rounded-full bg-[#111214]" />
                <span className="h-5 w-5 rounded-full bg-[#1254D8]/30" />
              </div>
              <div className="flex flex-wrap gap-4 text-[10px] font-bold tracking-widest text-[#6B7280] uppercase">
                <Link to="/" className="hover:text-[#1254D8]">
                  Overview
                </Link>
                <Link to="/about" className="hover:text-[#1254D8]">
                  About Us
                </Link>
                <Link to="/pricing" className="hover:text-[#1254D8]">
                  Pricing
                </Link>
                <Link to="/contact" className="hover:text-[#1254D8]">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
          </Reveal>
        </div>

        {/* SUBSCRIBE Banner */}
        <div className="relative overflow-hidden bg-[#141517] py-16 sm:py-20">
          <img
            src="/images/bento-gps.jpg"
            alt="Protracker security banner"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <p className="pointer-events-none select-none text-center text-5xl font-extrabold tracking-[0.06em] text-white/90 sm:text-7xl lg:text-8xl">
              SUBSCRIBE
            </p>

            <div className="mx-auto -mt-4 max-w-4xl rounded-2xl bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:-mt-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h3 className="text-lg font-extrabold text-[#111214] sm:text-xl">
                    Experience The Protracker Standard
                  </h3>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Get firmware updates, security alerts, and exclusive car tracker &amp; CCTV offers.
                  </p>
                </div>

                {subscribed ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#1254D8]/10 px-5 py-3 text-xs font-bold text-[#1254D8]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Subscribed to Protracker updates!</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="flex w-full max-w-sm items-center rounded-full bg-[#F4F5F7] p-1.5 ring-1 ring-black/10"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email..."
                      className="w-full bg-transparent px-4 text-xs text-[#111214] placeholder-[#9CA3AF] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1254D8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F46B8] transition-colors"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
