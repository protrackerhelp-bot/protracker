import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';

// NO: 3 Okarki, Borokiri Sandfilled, Port Harcourt, Rivers State
const HQ_COORDS: [number, number] = [4.7497, 7.0375];

export default function ContactPage() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const [serviceType, setServiceType] = useState<string>('car');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: HQ_COORDS,
      zoom: 14,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const customIcon = L.divIcon({
      className: 'protracker-map-pin',
      html: `<div style="width:20px;height:20px;border-radius:9999px;background:#1254D8;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(18,84,216,0.45);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    L.marker(HQ_COORDS, { icon: customIcon })
      .addTo(map)
      .bindPopup(
        '<strong>Protracker — Majestic Services &amp; Technical Support</strong><br/>NO: 3 Okarki, Borokiri Sandfilled<br/>Port Harcourt, Rivers State<br/>Tel: 08062386009'
      )
      .openPopup();

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setSending(true);
    setError('');

    try {
      const res = await fetch('https://formsubmit.co/ajax/3fcef04bf669e89e58e0d0a7ddca3b66', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Protracker Inquiry: ${serviceType.toUpperCase()} — ${name}`,
          service: serviceType,
          name,
          phone: phone || 'Not provided',
          email,
          message: message || 'No additional message',
        }),
      });

      if (!res.ok) throw new Error('Unable to send message right now.');
      setSubmitted(true);
    } catch {
      setError('Could not send email right now. Please try again or reach us on WhatsApp (08062386009).');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#F4F5F7] py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#6B7280] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8]" />
            <span>CONTACT PROTRACKER</span>
          </div>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#111214] sm:text-5xl">
            Let&apos;s Secure Your
            <br />
            Vehicles &amp; Property.
          </h1>
          <p className="mt-4 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
            Reach our installation and 24/7 monitoring team by form, phone, WhatsApp, or visit our
            operations center on the live map below.
          </p>
        </div>

        {/* Direct Contact Cards: Phone, WhatsApp, Location */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Phone Number Card */}
          <a
            href="tel:08062386009"
            className="group flex items-start gap-4 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:ring-[#1254D8]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1254D8]/10 text-[#1254D8] group-hover:bg-[#1254D8] group-hover:text-white transition-colors">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-widest text-[#9CA3AF] uppercase">
                Majestic Technical Support
              </p>
              <p className="mt-1 text-base font-extrabold text-[#111214]">08062386009</p>
              <p className="mt-1 text-xs text-[#6B7280]">Call for Sales &amp; 24/7 Support</p>
            </div>
          </a>

          {/* WhatsApp Number Card */}
          <a
            href="https://wa.me/2348062386009"
            target="_blank"
            rel="noreferrer"
            className="group flex items-start gap-4 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:ring-[#1254D8]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1254D8]/10 text-[#1254D8] group-hover:bg-[#1254D8] group-hover:text-white transition-colors">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-widest text-[#9CA3AF] uppercase">
                WhatsApp Direct
              </p>
              <p className="mt-1 text-base font-extrabold text-[#111214]">08062386009</p>
              <p className="mt-1 text-xs text-[#1254D8] font-semibold">
                Chat on WhatsApp &rarr;
              </p>
            </div>
          </a>

          {/* Office & Hours Card */}
          <div className="flex items-start gap-4 rounded-2xl bg-[#141517] p-6 text-white shadow-xs">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1254D8] text-white">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-widest text-white/55 uppercase">
                Service Location
              </p>
              <p className="mt-1 text-sm font-bold">
                NO: 3 Okarki, Borokiri Sandfilled, Port Harcourt
              </p>
              <a
                href="mailto:protracker.help@gmail.com"
                className="mt-1 block text-xs text-[#93C5FD] hover:underline"
              >
                protracker.help@gmail.com
              </a>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                <Clock className="h-3.5 w-3.5" />
                <span>Mon–Sat: 8:00 AM – 7:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Form + Live Map Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-6 rounded-[24px] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#111214]">Send Us a Message</h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Tell us what you want to protect and we&apos;ll send a tailored quote within 15 minutes.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-[#F4F5F7] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#1254D8]" />
                <h3 className="mt-3 text-lg font-extrabold text-[#111214]">
                  Request Received!
                </h3>
                <p className="mt-2 text-xs text-[#6B7280]">
                  Thank you, <span className="font-bold text-[#111214]">{name}</span>. A Protracker
                  specialist will reach out to <span className="font-bold">{email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-5 rounded-full bg-[#1254D8] px-5 py-2 text-xs font-bold text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Service Interest Selector */}
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    I&apos;m Interested In
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      { id: 'car', label: 'Car Tracker' },
                      { id: 'cctv', label: 'CCTV Camera' },
                      { id: 'fence', label: 'Electric Fence' },
                      { id: 'smart-door', label: 'Smart Door Keys' },
                      { id: 'solar', label: 'Solar & Inverters' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setServiceType(opt.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                          serviceType === opt.id
                            ? 'bg-[#1254D8] text-white'
                            : 'bg-[#F4F5F7] text-[#6B7280] hover:text-[#111214]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="mt-1.5 w-full rounded-xl bg-[#F4F5F7] px-4 py-3 text-xs text-[#111214] placeholder-[#9CA3AF] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="mt-1.5 w-full rounded-xl bg-[#F4F5F7] px-4 py-3 text-xs text-[#111214] placeholder-[#9CA3AF] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl bg-[#F4F5F7] px-4 py-3 text-xs text-[#111214] placeholder-[#9CA3AF] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    Message / Asset Details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Number of vehicles or CCTV cameras needed..."
                    className="mt-1.5 w-full rounded-xl bg-[#F4F5F7] px-4 py-3 text-xs text-[#111214] placeholder-[#9CA3AF] ring-1 ring-black/5 focus:ring-2 focus:ring-[#1254D8] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1254D8] px-6 py-3.5 text-xs font-bold text-white hover:bg-[#0F46B8] disabled:opacity-60 transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{sending ? 'Sending...' : 'Send Request'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Live Interactive Map */}
          <div className="lg:col-span-6 flex flex-col overflow-hidden rounded-[24px] bg-white">
            <div className="flex items-center justify-between border-b border-black/5 px-6 py-4">
              <div>
                <h2 className="text-sm font-extrabold text-[#111214]">
                  Live Interactive Map
                </h2>
                <p className="text-[11px] text-[#6B7280]">
                  NO: 3 Okarki, Borokiri Sandfilled, Port Harcourt, Rivers State
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1254D8]/10 px-3 py-1 text-[10px] font-bold text-[#1254D8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1254D8] animate-pulse" />
                LIVE MAP
              </span>
            </div>
            <div
              ref={mapContainerRef}
              className="min-h-[380px] flex-1 w-full bg-[#E5E7EB]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
