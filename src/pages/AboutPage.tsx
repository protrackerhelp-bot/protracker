import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Radio, Eye, Cpu } from 'lucide-react';

const STATS = [
  { value: '50,000+', label: 'Vehicles & Cameras Online' },
  { value: '99.8%', label: 'Theft Recovery & Uptime' },
  { value: '< 2.4s', label: 'Real-Time Alert Latency' },
  { value: '24/7', label: 'Live Operations Center' },
];

const PILLARS = [
  {
    icon: Radio,
    title: 'Dual-Band GPS Telemetry',
    desc: 'Sub-meter positioning with anti-jamming detection, backup battery, and remote engine immobilization.',
  },
  {
    icon: Eye,
    title: '4K AI Optical Vision',
    desc: 'Full-color night vision CCTV with smart perimeter analytics that filter out false triggers.',
  },
  {
    icon: Shield,
    title: 'End-to-End Encryption',
    desc: 'Every video stream and location ping is encrypted in transit and at rest with zero third-party access.',
  },
  {
    icon: Cpu,
    title: 'Dedicated Hardware',
    desc: 'Purpose-built Car GPS Trackers and 4K AI CCTV Cameras engineered for 24/7 reliability.',
  },
];

const TEAM = [
  {
    name: 'Emeka Nwosu',
    role: 'Founder & Lead Telemetry Engineer',
    bio: 'Over 12 years deploying GPS vehicle trackers, engine immobilizers, and fleet monitoring across Nigeria.',
  },
  {
    name: 'Tunde Adeyemi',
    role: 'Head of CCTV, Smart Locks & Solar',
    bio: 'Leads 4K CCTV, electric fencing, smart door key access, and hybrid solar inverter installations.',
  },
  {
    name: 'Amara Okafor',
    role: 'Director, Majestic Technical Support',
    bio: 'Oversees 24/7 customer support, rapid vehicle recovery coordination, and Port Harcourt field technicians.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F4F5F7]">
      {/* Hero */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8]" />
                <span>ABOUT PROTRACKER</span>
              </div>
              <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#111214] sm:text-5xl">
                Built to Protect
                <br />
                What Moves &amp; Stands.
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#6B7280]">
                Backed by <span className="font-bold text-[#111214]">Majestic Services &amp; Technical Support</span>{' '}
                (08062386009), Protracker delivers professional installation and support across Port
                Harcourt for Car GPS Trackers, CCTV Cameras, Electric Fences, Smart Door Keys, and
                Solar &amp; Inverter systems.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1254D8] px-6 py-3 text-xs font-bold text-white hover:bg-[#0F46B8] transition-colors"
                >
                  <span>Explore Plans</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#111214] ring-1 ring-black/10 hover:bg-[#111214] hover:text-white transition-colors"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-[22px] bg-white aspect-[4/5]">
                  <img
                    src="/images/bento-gps.jpg"
                    alt="Protracker GPS hardware"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[22px] bg-white aspect-[4/5] mt-8">
                  <img
                    src="/images/bento-cctv.jpg"
                    alt="Protracker 4K CCTV camera"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Stats Band */}
      <section className="bg-[#141517] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-l border-white/15 pl-5">
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-white/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Pillars */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold tracking-[0.16em] text-[#1254D8] uppercase">
              OUR ARCHITECTURE
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#111214] sm:text-4xl">
              Hardware &amp; Cloud,
              <br />
              Engineered Together.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#F4F5F7] p-6 ring-1 ring-black/5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1254D8] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-[#111214]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team (Dummy Data) */}
      <section className="bg-[#F4F5F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
                LEADERSHIP
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#111214]">
                The Team Behind Protracker
              </h2>
            </div>
            <Link
              to="/contact"
              className="text-xs font-bold text-[#1254D8] hover:underline"
            >
              Partner with us &rarr;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM.map((member, idx) => (
              <div
                key={member.name}
                className="rounded-[22px] bg-white p-6 shadow-xs ring-1 ring-black/5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1254D8]/10 text-sm font-extrabold text-[#1254D8]">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                  <span className="text-xs font-bold text-[#D1D5DB]">0{idx + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-bold text-[#111214]">{member.name}</h3>
                <p className="text-xs font-semibold text-[#1254D8]">{member.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
