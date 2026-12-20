'use client';

import { ThemeSwitch } from './PortfolioTheme';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { href: '/explore', label: 'Explore' },
    { href: '/about', label: 'About' },
    { href: '/journey', label: 'My Journey' },
    { href: '/experience', label: 'Experience' },
    { href: '/projects', label: 'Projects' },
    { href: '/skills', label: 'Skills' },
    { href: '/certifications', label: 'Credentials' },
    { href: '/research', label: 'Research' },
    { href: '/contact', label: 'Contact' },
  ];



  return (
    <nav className="fixed w-full top-0 z-50 pt-3 px-3">
      {/* Glow effect at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-20 bg-gradient-to-t from-primary/20 to-transparent blur-3xl pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-1 md:px-0">
        <div className="nav-surface flex justify-between items-center px-4 md:px-6 py-1.5 md:py-3 rounded-full bg-panel backdrop-blur-2xl border border-line hover:border-[#3AD4FF]/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
          
          {/* Left Navigation */}
          <div className="hidden xl:flex items-center gap-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative font-inter text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${isActive ? 'text-ink' : 'text-copy hover:text-ink'}`}
                >
                  <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                  <span className={`absolute -bottom-1 left-0 h-[1.5px] transition-all duration-300 shadow-[0_0_8px_rgba(255,255,255,0.5)] ${isActive ? 'w-full bg-action' : 'w-0 bg-primary group-hover:w-full'}`} />
                </Link>
              );
            })}
          </div>

          {/* Center Logo */}
          <Link 
            href="/" 
            className="group relative px-4 md:px-6 py-1 md:py-2 rounded-full bg-panel hover:bg-tint transition-all duration-300 border border-line hover:border-[#3AD4FF]/50 shadow-inner overflow-hidden"
          >
            <span className={`font-playfair text-sm md:text-lg font-black tracking-tighter transition-colors relative z-10 ${pathname === '/' ? 'text-brand' : 'text-ink group-hover:text-brand'}`}>NKR</span>
            <div className="absolute inset-0 bg-[#3AD4FF]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
 
          {/* Right Social Links - Desktop */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href="https://linkedin.com/in/nikhilrohid"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-10 h-10 flex items-center justify-center rounded-xl text-copy hover:text-ink hover:bg-primary/20 transition-all duration-300 border border-line hover:border-primary/30"
              title="LinkedIn"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://github.com/nikhilrohid26"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-10 h-10 flex items-center justify-center rounded-xl text-copy hover:text-ink hover:bg-primary/20 transition-all duration-300 border border-line hover:border-primary/30"
              title="GitHub"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
 
          <ThemeSwitch />
          {/* Mobile Menu Button */}
          <button
            aria-label="Navigation menu" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden flex flex-col gap-1.5 p-2 hover:bg-tint rounded-lg transition-colors"
          >
            <span className={`w-6 h-0.5 bg-action transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-action transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-action transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
 
        {/* Mobile Menu */}
        {isOpen && (
          <div className="xl:hidden flex flex-col gap-4 max-h-[76vh] overflow-auto mt-4 px-8 py-6 rounded-2xl bg-panel backdrop-blur-3xl border border-line shadow-2xl">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-inter text-sm font-black uppercase tracking-[0.2em] transition-colors ${isActive ? 'text-brand' : 'text-copy hover:text-ink'}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex gap-6 pt-6 border-t border-line">
              <a
                href="https://linkedin.com/in/nikhilrohid"
                target="_blank"
                rel="noopener noreferrer"
                className="text-copy hover:text-brand transition-colors"
                title="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://github.com/nikhilrohid26"
                target="_blank"
                rel="noopener noreferrer"
                className="text-copy hover:text-brand transition-colors"
                title="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
        ) }
      </div>
    </nav>
  );
}
