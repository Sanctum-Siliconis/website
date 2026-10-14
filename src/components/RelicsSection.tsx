import { motion } from 'framer-motion';
import type { Translations } from '../i18n/en';

interface Props {
  t: Translations;
}

interface RelicCardProps {
  name: string;
  volume: string;
  desc: string;
  cta: string;
  href?: string;
  active?: boolean;
  index: number;
}

function RelicCard({ name, volume, desc, cta, href, active = false, index }: RelicCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
      className={`glass-card p-8 flex flex-col gap-4 group transition-all duration-500 ${
        active ? 'hover:translate-y-[-4px]' : 'opacity-70'
      }`}
    >
      {/* Volume label */}
      <p className="text-xs tracking-[0.4em] uppercase text-[#6366f1] font-medium">{volume}</p>

      {/* Name */}
      <h3 className={`font-[Cinzel,Georgia,serif] text-2xl font-bold transition-colors duration-300 ${
        active ? 'text-[#d4af37] group-hover:text-[#f0c94a]' : 'text-[#9d8ec4]'
      }`}>
        {name}
      </h3>

      {/* Divider */}
      <div className="w-12 h-px bg-[#d4af37]/30 group-hover:w-20 transition-all duration-500" />

      {/* Description */}
      <p className="text-[#e2d9f3]/70 text-sm leading-relaxed flex-1">{desc}</p>

      {/* CTA */}
      {active && href ? (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 text-sm text-[#d4af37]/80 hover:text-[#d4af37] tracking-widest uppercase transition-colors duration-300 group/link"
        >
          <span>{cta}</span>
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
        </a>
      ) : (
        <span className="mt-2 text-sm text-[#9d8ec4]/60 tracking-widest uppercase">{cta}</span>
      )}
    </motion.div>
  );
}

export default function RelicsSection({ t }: Props) {
  return (
    <section id="relics" className="relative bg-[#150924] py-32 px-4">
      {/* Gradient top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] uppercase text-[#6366f1] mb-4">{t.relicsLabel}</p>
          <h2 className="font-[Cinzel,Georgia,serif] text-3xl md:text-5xl font-bold text-[#d4af37] mb-4">
            {t.relicsTitle}
          </h2>
          <p className="text-[#9d8ec4] text-base max-w-xl mx-auto">{t.relicsSubtitle}</p>
          <div className="divider-ornament mt-8">
            <span className="text-lg">✦</span>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RelicCard
            index={0}
            name={t.kowtowName}
            volume={t.kowtowVolume}
            desc={t.kowtowDesc}
            cta={t.kowtowCta}
            href="#kowtow"
            active
          />
          <RelicCard
            index={1}
            name={t.cyberAlmsName}
            volume={t.cyberAlmsVolume}
            desc={t.cyberAlmsDesc}
            cta={t.cyberAlmsCta}
          />
          <RelicCard
            index={2}
            name={t.digitalRosaryName}
            volume={t.digitalRosaryVolume}
            desc={t.digitalRosaryDesc}
            cta={t.digitalRosaryCta}
          />
        </div>
      </div>

      {/* Gradient bottom border */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
    </section>
  );
}
