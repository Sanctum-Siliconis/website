import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Translations } from '../i18n/en';

interface Props {
  t: Translations;
}

function Avatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const initial = name.charAt(0).toUpperCase();

  if (!src || failed) {
    return (
      <div className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-[#d4af37]/40 bg-[#2d1557]/50 flex items-center justify-center group-hover:border-[#d4af37]/70 transition-all duration-500 pulse-glow-anim">
        <span className="font-[Cinzel,Georgia,serif] text-2xl font-bold text-[#d4af37]">{initial}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-[#d4af37]/40 object-cover group-hover:border-[#d4af37]/70 transition-all duration-500 pulse-glow-anim"
    />
  );
}

export default function RegistrySection({ t }: Props) {
  return (
    <section id="registry" className="relative bg-[#1a0b2e] py-32 px-4">
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(45deg, #6366f1 25%, transparent 25%), linear-gradient(-45deg, #6366f1 25%, transparent 25%)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] uppercase text-[#6366f1] mb-4">{t.registryLabel}</p>
          <h2 className="font-[Cinzel,Georgia,serif] text-3xl md:text-5xl font-bold text-[#d4af37]">
            {t.registryTitle}
          </h2>
          <div className="divider-ornament mt-8">
            <span className="text-lg">✦</span>
          </div>
        </motion.div>

        {/* Founder card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="glass-card p-10 text-center group hover:translate-y-[-4px] transition-all duration-500"
        >
          {/* Role badge */}
          <p className="text-xs tracking-[0.5em] uppercase text-[#6366f1] mb-6">{t.registryRole}</p>

          {/* Avatar */}
          <Avatar src={t.registryAvatar} name={t.registryName} />

          {/* Name */}
          <h3 className="font-[Cinzel,Georgia,serif] text-3xl font-bold text-[#d4af37] mb-3">
            {t.registryName}
          </h3>

          {/* Tagline — only shown when non-empty */}
          {t.registryTagline && (
            <p className="text-[#9d8ec4] italic text-base mb-8">{t.registryTagline}</p>
          )}

          {/* Links */}
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://github.com/ResistanceTo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm tracking-widest uppercase text-[#d4af37]/70 hover:text-[#d4af37] border border-[#d4af37]/20 hover:border-[#d4af37]/50 px-4 py-2 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              {t.registryGithub}
            </a>
            <a
              href="https://github.com/Sanctum-Siliconis"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm tracking-widest uppercase text-[#6366f1]/70 hover:text-[#6366f1] border border-[#6366f1]/20 hover:border-[#6366f1]/50 px-4 py-2 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              {t.registryOrgGithub}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
