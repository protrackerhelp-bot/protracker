import { Link } from 'react-router-dom';
import { ProtrackerLogo } from './Navbar';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1254D8] text-white">
      {/* Subtle large watermark icon in bottom-left matching reference */}
      <div className="pointer-events-none absolute -bottom-16 -left-16 opacity-10">
        <svg viewBox="0 0 200 200" className="h-72 w-72" fill="none" stroke="currentColor" strokeWidth="8">
          <circle cx="100" cy="100" r="60" />
          <circle cx="100" cy="100" r="24" />
          <path d="M100 10v35M100 155v35M10 100h35M155 100h35" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 pt-14 pb-12 sm:px-8">
        {/* Top Row: Logo + Socials */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
          <ProtrackerLogo dark />
          <div className="flex items-center gap-3 text-xs font-medium text-white/80">
            <a
              href="https://wa.me/2348062386009"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/10 px-3.5 py-1.5 hover:bg-white/20 transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="tel:08062386009"
              className="rounded-full bg-white/10 px-3.5 py-1.5 hover:bg-white/20 transition-colors"
            >
              Call 24/7
            </a>
            <Link
              to="/contact"
              className="rounded-full bg-white/10 px-3.5 py-1.5 hover:bg-white/20 transition-colors"
            >
              Support
            </Link>
          </div>
        </div>

        {/* Middle Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-4 space-y-4">
            <p className="max-w-xs text-xs leading-relaxed text-white/80">
              Protracker — powered by Majestic Services &amp; Technical Support. Car GPS Trackers,
              CCTV Cameras, Electric Fences, Smart Door Keys, and Solar &amp; Inverters.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#1254D8] ring-2 ring-[#1254D8]">
                  PT
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111214] text-[10px] font-bold text-white ring-2 ring-[#1254D8]">
                  MS
                </span>
              </div>
              <a
                href="mailto:protracker.help@gmail.com"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                protracker.help@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold tracking-widest text-white/60 uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-white/90">
              <li>
                <Link to="/" className="hover:text-white hover:underline">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white hover:underline">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-bold tracking-widest text-white/60 uppercase">
              Security &amp; Power
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-white/90">
              <li>
                <Link to="/pricing" className="hover:text-white hover:underline">
                  Car GPS Trackers
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white hover:underline">
                  CCTV Cameras
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white hover:underline">
                  Electric Fence &amp; Smart Door Keys
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white hover:underline">
                  Solar &amp; Inverters
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-bold tracking-widest text-white/60 uppercase">
              Majestic Technical Support
            </h4>
            <div className="space-y-2 text-xs text-white/90">
              <a href="tel:08062386009" className="flex items-center gap-2 hover:underline">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span>08062386009</span>
              </a>
              <a
                href="https://wa.me/2348062386009"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>WhatsApp: 08062386009</span>
              </a>
              <p className="flex items-start gap-2 text-white/75 pt-1">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>NO: 3 Okarki, Borokiri Sandfilled, Port Harcourt, Rivers State</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-[11px] text-white/65 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Protracker Security Systems. All rights reserved.</p>
          <p>Car GPS Tracking &amp; Smart CCTV Surveillance</p>
        </div>
      </div>
    </footer>
  );
}
