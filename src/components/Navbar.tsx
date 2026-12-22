import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

export function ProtrackerLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          dark ? 'bg-white p-1 shadow-xs' : 'bg-white/90 p-1 ring-1 ring-black/5 shadow-xs'
        }`}
      >
        <img
          src="/images/protracker-icon.jpg"
          alt="Protracker shield logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span
        className={`text-sm font-extrabold tracking-[0.14em] uppercase ${
          dark ? 'text-white' : 'text-[#111214]'
        }`}
      >
        PROTRACKER
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Overview', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F4F5F7]/90 backdrop-blur-md border-b border-black/5">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
        {/* Left: Logo + Hotline */}
        <div className="flex items-center gap-6">
          <ProtrackerLogo />
          <a
            href="tel:08062386009"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#6B7280] shadow-xs ring-1 ring-black/5 hover:text-[#1254D8] transition-colors"
          >
            <Phone className="h-3 w-3 text-[#1254D8]" />
            <span>08062386009</span>
          </a>
        </div>

        {/* Center-Right: Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/80 p-1 ring-1 ring-black/5">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                isActive(link.to)
                  ? 'bg-[#1254D8] text-white shadow-xs'
                  : 'text-[#6B7280] hover:text-[#111214]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Primary Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#111214] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#1254D8]"
          >
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111214] ring-1 ring-black/10 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-black/5 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive(link.to)
                    ? 'bg-[#1254D8] text-white'
                    : 'text-[#111214] hover:bg-[#F4F5F7]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[#111214] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
