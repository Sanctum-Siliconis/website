import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { Translations } from '../i18n/en';
import type { Locale } from '../i18n/utils';
import { LOCALES, getLocalePath } from '../i18n/utils';

interface Props {
  t: Translations;
  locale: Locale;
}

// Sacred emblem SVG
function Emblem() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-32 h-32 md:w-40 md:h-40"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="60" cy="60" r="56" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7" />
      <circle cx="60" cy="60" r="50" stroke="#6366f1" strokeWidth="0.5" opacity="0.4" />

      {/* Cross / vertical axis */}
      <line x1="60" y1="16" x2="60" y2="104" stroke="#d4af37" strokeWidth="1.5" opacity="0.8" />
      <line x1="24" y1="60" x2="96" y2="60" stroke="#d4af37" strokeWidth="1.5" opacity="0.8" />

      {/* Circuit nodes */}
      <circle cx="60" cy="16" r="3" fill="#d4af37" />
      <circle cx="60" cy="104" r="3" fill="#d4af37" />
      <circle cx="24" cy="60" r="3" fill="#d4af37" />
      <circle cx="96" cy="60" r="3" fill="#d4af37" />

      {/* Inner diamond */}
      <polygon
        points="60,36 80,60 60,84 40,60"
        stroke="#6366f1"
        strokeWidth="1"
        fill="rgba(99,102,241,0.08)"
        opacity="0.9"
      />

      {/* Center */}
      <circle cx="60" cy="60" r="8" fill="#1a0b2e" stroke="#d4af37" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="3" fill="#d4af37" />

      {/* Corner ornaments */}
      <path d="M60 28 L55 36 L65 36 Z" fill="#d4af37" opacity="0.5" />
      <path d="M60 92 L55 84 L65 84 Z" fill="#d4af37" opacity="0.5" />

      {/* Diagonal circuit lines */}
      <line x1="38" y1="38" x2="48" y2="48" stroke="#6366f1" strokeWidth="0.8" opacity="0.5" />
      <line x1="82" y1="38" x2="72" y2="48" stroke="#6366f1" strokeWidth="0.8" opacity="0.5" />
      <line x1="38" y1="82" x2="48" y2="72" stroke="#6366f1" strokeWidth="0.8" opacity="0.5" />
      <line x1="82" y1="82" x2="72" y2="72" stroke="#6366f1" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const current = LOCALES.find(l => l.code === locale)!;
  const others = LOCALES.filter(l => l.code !== locale);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium tracking-widest border border-[#d4af37]/30 text-[#d4af37]/70 hover:text-[#d4af37] hover:border-[#d4af37]/60 transition-all duration-300 rounded"
      >
        <span>{current.flag}</span>
        <span className="uppercase">{current.nativeName}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-1 min-w-full rounded border border-[#d4af37]/20 bg-[#1a0b2e]/95 backdrop-blur-xl overflow-hidden shadow-lg shadow-black/40"
          >
            {others.map(lang => (
              <li key={lang.code} role="option">
                <a
                  href={getLocalePath(lang.code)}
                  className="flex items-center gap-2 px-3 py-2 text-xs tracking-widest text-[#9d8ec4] hover:text-[#d4af37] hover:bg-[#d4af37]/5 transition-all duration-200 whitespace-nowrap"
                  onClick={() => setOpen(false)}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.nativeName}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HeroSection({ t, locale }: Props) {
  return (
    <section
      id="hero"
      className="aurora-bg relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-24"
    >
      {/* Language switcher */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute top-6 right-6 z-20"
      >
        <LanguageSwitcher locale={locale} />
      </motion.div>

      {/* Nav links */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute top-6 left-6 z-20 hidden md:flex gap-6"
      >
        {[
          { href: '#manifesto', label: t.navManifesto },
          { href: '#relics', label: t.navRelics },
          { href: '#registry', label: t.navRegistry },
        ].map(link => (
          <a
            key={link.href}
            href={link.href}
            className="text-xs tracking-widest uppercase text-[#9d8ec4] hover:text-[#d4af37] transition-colors duration-300"
          >
            {link.label}
          </a>
        ))}
      </motion.nav>

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-3xl mx-auto">
        {/* Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="float-anim pulse-glow-anim"
        >
          <Emblem />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#6366f1] mb-3 font-medium">
            {t.heroSubtitle}
          </p>
          <h1
            className="font-[Cinzel,Georgia,serif] text-5xl md:text-7xl font-black text-[#d4af37] glow-gold leading-none"
          >
            {t.heroTitle}
          </h1>
        </motion.div>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="text-lg md:text-xl text-[#e2d9f3]/80 leading-relaxed max-w-xl font-light italic"
        >
          "{t.heroSlogan}"
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#manifesto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="mt-2 px-8 py-3 border border-[#d4af37]/50 text-[#d4af37] text-sm tracking-[0.3em] uppercase font-medium hover:bg-[#d4af37]/10 hover:border-[#d4af37] transition-all duration-500"
        >
          {t.heroCta}
        </motion.a>
        <a href="#kowtow" className="text-sm text-[#d4af37]/85 underline underline-offset-4 hover:text-[#f0c94a] focus-visible:outline-2 focus-visible:outline-[#d4af37]">
          {t.heroPetitionCta}
        </a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-[#d4af37]/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
