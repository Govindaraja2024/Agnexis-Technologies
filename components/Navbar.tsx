'use client';

import Link from 'next/link';

export default function Navbar() {
  const links = [
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/industries', label: 'Industries' },
    { href: '/how-we-work', label: 'How We Work' },
    { href: '/why-agnexis', label: 'Why Agnexis' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Top Accent Line */}
      <div className="h-1 bg-gradient-to-r from-blue-900 via-blue-600 to-slate-400" />

      <div className="border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="h-24 flex items-center justify-between">

            {/* Left Side */}
            <div className="flex items-center gap-16">

              {/* Logo */}
              <Link href="/" className="flex items-center gap-4">
                <img
                  src="/logo.svg"
                  alt="Agnexis Technologies"
                  className="h-12 w-auto"
                />

                <div>
                  <div className="text-[24px] font-semibold text-slate-900 leading-none">
                    Agnexis
                  </div>

                  <div className="text-[11px] tracking-[0.25em] text-slate-500 uppercase mt-1">
                    Technologies Pvt Ltd
                  </div>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="flex items-center gap-10">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="
                      text-[15px]
                      font-medium
                      text-slate-700
                      hover:text-blue-700
                      transition-colors
                    "
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6">
              <Link
                href="/contact"
                className="
                  border
                  border-blue-700
                  px-6
                  py-2.5
                  text-sm
                  font-medium
                  text-blue-700
                  hover:bg-blue-700
                  hover:text-white
                  transition-all
                "
              >
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}