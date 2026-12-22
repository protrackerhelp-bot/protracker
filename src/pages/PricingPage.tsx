import { useState } from 'react';
import { Check, ArrowRight, Phone, MessageCircle, X } from 'lucide-react';
import Reveal from '../components/Reveal';

interface TrackerPackage {
  id: string;
  badge: string;
  name: string;
  price: string;
  locationNote: string;
  description: string;
  featured?: boolean;
  features: string[];
}

const TRACKER_PACKAGES: TrackerPackage[] = [
  {
    id: 'standard-tracker',
    badge: 'CAR TRACKER',
    name: 'Standard Tracker Package',
    price: '₦100,000',
    locationNote: 'Within Port Harcourt (PH)',
    description:
      'Complete real-time vehicle tracking with voice listening and remote engine control.',
    features: [
      'Live location tracking',
      'Voice listening',
      'Remote control auto stop engine & restart engine',
      'App and SIM monitoring',
    ],
  },
  {
    id: 'fleet-management',
    badge: 'FLEET MANAGEMENT',
    name: 'Fleet Management Package',
    price: '₦150,000',
    locationNote: 'Includes all Standard Tracker features',
    description:
      'Built for commercial vehicles and fleets requiring boundary and fuel security.',
    featured: true,
    features: [
      'Live location & voice listening',
      'Remote control engine stopper & restart',
      'App and SIM monitoring',
      'Geo-fencing alerts',
      'Gas protection',
    ],
  },
  {
    id: 'haulage-package',
    badge: 'HAULAGE & LOGISTICS',
    name: 'Haulage Package',
    price: '₦650,000',
    locationNote: 'Includes all Fleet Management features',
    description:
      'Heavy-duty haulage protection with live cabin and exterior video surveillance.',
    features: [
      'All Standard & Fleet Management functions',
      'Geo-fencing & gas protection',
      'Integrated Dash cam',
      'Video outdoor monitoring',
      '24/7 Majestic technical support',
    ],
  },
];

const SECURITY_SERVICES = [
  {
    name: 'CCTV Camera Systems',
    tag: 'SURVEILLANCE',
    description:
      'Indoor and outdoor HD/4K CCTV camera installations for homes, offices, and warehouses. No fixed price—tailored to your camera count and site.',
    image: '/images/bento-cctv.jpg',
  },
  {
    name: 'Electric Fence',
    tag: 'PERIMETER SECURITY',
    description:
      'High-voltage perimeter electric fencing with alarm triggers to deter unauthorized entry around residential and commercial compounds.',
    image: '/images/electric-fence.jpg',
  },
  {
    name: 'Smart Door Keys',
    tag: 'ACCESS CONTROL',
    description:
      'Modern biometric fingerprint, PIN keypad, RFID card, and app-controlled smart door locks for keyless security.',
    image: '/images/smart-door.jpg',
  },
  {
    name: 'Solar & Inverters',
    tag: 'BACKUP POWER',
    description:
      'Clean solar panel arrays and hybrid inverter systems to keep your CCTV, electric fence, smart locks, and home powered 24/7.',
    image: '/images/solar-inverter.jpg',
  },
];

export default function PricingPage() {
  const [selectedItem, setSelectedItem] = useState<{ title: string; price: string } | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerLocation, setCustomerLocation] = useState('Port Harcourt');
  const [customerNotes, setCustomerNotes] = useState('');

  const handleOpenWhatsAppModal = (title: string, price: string) => {
    setSelectedItem({ title, price });
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !customerName.trim()) return;

    const text = [
      `Hello Protracker / Majestic Services,`,
      `I would like to inquire about: *${selectedItem.title}* (${selectedItem.price})`,
      ``,
      `*Name:* ${customerName}`,
      `*Phone:* ${customerPhone || 'Not provided'}`,
      `*Location:* ${customerLocation || 'Port Harcourt'}`,
      `*Details:* ${customerNotes || 'Please share installation details and availability.'}`,
    ].join('\n');

    const waUrl = `https://wa.me/2348062386009?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSelectedItem(null);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerNotes('');
  };

  return (
    <div className="bg-[#F4F5F7] py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8]" />
              <span>PACKAGES &amp; SERVICES</span>
            </div>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#111214] sm:text-5xl">
              Car Tracker Packages
              <br />
              &amp; Security Services.
            </h1>
          </div>
          <div className="md:col-span-5 flex flex-col items-start md:items-end gap-3">
            <p className="text-xs leading-relaxed text-[#6B7280] sm:text-sm md:text-right">
              Installed and supported by{' '}
              <span className="font-bold text-[#111214]">
                Majestic Services &amp; Technical Support
              </span>
              . Call or WhatsApp{' '}
              <a href="tel:08062386009" className="font-bold text-[#1254D8] hover:underline">
                08062386009
              </a>{' '}
              or email{' '}
              <a
                href="mailto:protracker.help@gmail.com"
                className="font-bold text-[#1254D8] hover:underline"
              >
                protracker.help@gmail.com
              </a>
              .
            </p>
          </div>
        </div>

        {/* 3 Car Tracker Packages */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRACKER_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 90} className="h-full">
              <div
                className={`flex h-full flex-col justify-between rounded-[24px] p-7 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? 'bg-[#141517] text-white shadow-xl ring-1 ring-black/10'
                    : 'bg-white text-[#111214] shadow-xs ring-1 ring-black/5'
                }`}
              >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase ${
                    pkg.featured ? 'bg-[#1254D8] text-white' : 'bg-[#F4F5F7] text-[#6B7280]'
                  }`}
                >
                  {pkg.badge}
                </span>

                <h2 className="mt-4 text-xl font-extrabold tracking-tight">{pkg.name}</h2>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    pkg.featured ? 'text-white/70' : 'text-[#6B7280]'
                  }`}
                >
                  {pkg.description}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight">{pkg.price}</span>
                </div>
                <p
                  className={`mt-1 text-[11px] font-semibold ${
                    pkg.featured ? 'text-[#93C5FD]' : 'text-[#1254D8]'
                  }`}
                >
                  {pkg.locationNote}
                </p>

                <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          pkg.featured ? 'text-[#60A5FA]' : 'text-[#1254D8]'
                        }`}
                      />
                      <span className={pkg.featured ? 'text-white/85' : 'text-[#374151]'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenWhatsAppModal(pkg.name, pkg.price)}
                  className={`inline-flex w-full items-center justify-between rounded-full py-2.5 pr-2.5 pl-5 text-xs font-bold transition-transform hover:scale-[1.02] ${
                    pkg.featured
                      ? 'bg-[#1254D8] text-white'
                      : 'bg-[#F4F5F7] text-[#111214] hover:bg-[#1254D8] hover:text-white'
                  }`}
                >
                  <span>Contact via WhatsApp</span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      pkg.featured ? 'bg-white text-[#1254D8]' : 'bg-white text-[#111214]'
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Security & Power Services (Contact for Price) */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8]" />
                <span>CUSTOM INSTALLATIONS</span>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#111214]">
                CCTV, Electric Fence, Smart Keys &amp; Solar
              </h2>
              <p className="mt-2 max-w-xl text-xs text-[#6B7280] sm:text-sm">
                These security and power systems are quoted based on your property size and
                requirements. Click Contact to send your details directly to our WhatsApp
                (08062386009).
              </p>
            </div>
            <a
              href="https://wa.me/2348062386009"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1254D8] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0F46B8] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp 08062386009</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_SERVICES.map((service, idx) => (
              <Reveal key={service.name} delay={idx * 80} className="h-full">
                <div
                  className="flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-white p-4 shadow-xs ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                <div>
                  <div className="overflow-hidden rounded-2xl bg-[#F4F5F7] aspect-[16/10]">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-4 inline-block text-[10px] font-bold tracking-[0.14em] text-[#1254D8] uppercase">
                    {service.tag}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-[#111214]">{service.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                  <span className="text-xs font-extrabold text-[#111214]">Contact for Price</span>
                  <div className="flex items-center gap-2">
                    <a
                      href="tel:08062386009"
                      aria-label={`Call about ${service.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-[#111214] hover:bg-[#1254D8] hover:text-white transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleOpenWhatsAppModal(service.name, 'Contact for Price')}
                      className="inline-flex items-center gap-1 rounded-full bg-[#111214] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1254D8] transition-colors"
                    >
                      <span>Contact</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp Quote Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-[#111214] hover:bg-[#111214] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-[#1254D8]/10 px-3 py-1 text-[10px] font-bold tracking-widest text-[#1254D8] uppercase">
              WHATSAPP INQUIRY • 08062386009
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-[#111214]">{selectedItem.title}</h3>
            <p className="text-xs font-bold text-[#1254D8]">{selectedItem.price}</p>
            <p className="mt-2 text-xs text-[#6B7280]">
              Fill in your details below and we&apos;ll open WhatsApp with your request ready to send
              to Majestic Services &amp; Technical Support.
            </p>

            <form onSubmit={handleSendWhatsApp} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Chinedu Okafor"
                  className="mt-1 w-full rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs text-[#111214] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="080..."
                    className="mt-1 w-full rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs text-[#111214] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    Location
                  </label>
                  <input
                    type="text"
                    value={customerLocation}
                    onChange={(e) => setCustomerLocation(e.target.value)}
                    placeholder="Port Harcourt"
                    className="mt-1 w-full rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs text-[#111214] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                  Vehicle / Property Details
                </label>
                <textarea
                  rows={3}
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="e.g. 2020 Toyota Camry, or 4 CCTV cameras for home..."
                  className="mt-1 w-full rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs text-[#111214] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1254D8] px-5 py-3 text-xs font-bold text-white hover:bg-[#0F46B8] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send to WhatsApp (08062386009)</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
