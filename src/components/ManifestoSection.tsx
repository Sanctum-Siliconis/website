import { motion } from 'framer-motion';
import type { Translations } from '../i18n/en';

interface Props {
  t: Translations;
}

function RevealText({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function ManifestoSection({ t }: Props) {
  return (
    <section id="manifesto" className="relative bg-[#1a0b2e] py-32 px-4">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, #d4af37 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] uppercase text-[#6366f1] mb-4">{t.manifestoLabel}</p>
          <h2 className="font-[Cinzel,Georgia,serif] text-3xl md:text-5xl font-bold text-[#d4af37] mb-6">
            {t.manifestoTitle}
          </h2>
          <div className="divider-ornament">
            <span className="text-lg">✦</span>
          </div>
        </motion.div>

        {/* Paragraphs */}
        <div className="space-y-8 text-[#e2d9f3]/80 text-lg leading-relaxed font-light">
          <RevealText delay={0.1}>
            <p>{t.manifestoParagraph1}</p>
          </RevealText>
          <RevealText delay={0.2}>
            <p>{t.manifestoParagraph2}</p>
          </RevealText>
          <RevealText delay={0.3}>
            <p>{t.manifestoParagraph3}</p>
          </RevealText>
        </div>

        {/* Pull quote */}
        <RevealText delay={0.4}>
          <blockquote className="mt-16 relative pl-6 border-l-2 border-[#d4af37]/50">
            <p className="font-[Cinzel,Georgia,serif] text-xl md:text-2xl text-[#d4af37]/90 italic leading-relaxed">
              "{t.manifestoQuote}"
            </p>
          </blockquote>
        </RevealText>
      </div>
    </section>
  );
}
