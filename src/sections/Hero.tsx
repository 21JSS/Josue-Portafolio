import type { PointerEvent } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { Portrait } from '../components/Portrait';
import { contactConfig, socialLinks } from '../data/socialLinks';

const github = socialLinks.find(link => link.id === 'github');
const spring = { stiffness: 65, damping: 18 };

function CoverTitle({ outline = false }: { outline?: boolean }) {
  const { t } = useTranslation();
  const letters = (
    <text x="-5" y="160" textLength="1001" lengthAdjust="spacingAndGlyphs">
      {t('hero.role').toUpperCase()}
    </text>
  );
  return (
    <motion.div className={outline ? 'cover-type outline-type' : 'cover-type'}
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .7, ease: 'easeOut' }}>
      <svg viewBox="0 0 1000 170" preserveAspectRatio="none">
        <defs>
          {outline ? (
            <mask id="letter-edges">
              <rect width="100%" height="100%" fill="white"/>
              <g fill="black">{letters}</g>
            </mask>
          ) : (
            <linearGradient id="foil">
              <stop stopColor="#bca27b"/>
              <stop offset=".49" stopColor="#e9cca1"/>
              <stop offset="1" stopColor="#ffe1a7"/>
            </linearGradient>
          )}
        </defs>
        {letters}
        {outline && <g mask="url(#letter-edges)" stroke="#ffe2ad" strokeWidth="3.6">{letters}</g>}
      </svg>
    </motion.div>
  );
}

export function Hero() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const shadowX = useTransform(x, [-1, 1], [30, -30]);
  const shadowY = useTransform(y, [-1, 1], [18, -18]);

  function followPointer(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(2 * (event.clientX - bounds.left) / bounds.width - 1);
    y.set(2 * (event.clientY - bounds.top) / bounds.height - 1);
  }

  function resetView() {
    x.set(0);
    y.set(0);
  }

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading"
      onPointerMove={followPointer} onPointerLeave={resetView}>
      <div className="cover">
        <div className="backdrop" aria-hidden="true">
          <CoverTitle/>
          <motion.div className="window-shadow" style={{ x: shadowX, y: shadowY }}/>
          <CoverTitle outline/>
        </div>

        <Portrait x={x} y={y}/>

        <div className="identity">
          <h1 id="hero-heading">{t('hero.name')} <span className="sr-only"> — {t('hero.role')}</span></h1>
          <p>{t('hero.degree')}</p>
        </div>
        <p className="availability">{t('hero.available')}</p>

        <div className="hero-links">
          {github?.url && (
            <a href={github.url} target="_blank" rel="noreferrer">
              <github.Icon size={20}/> GitHub <ArrowUpRight size={14}/>
            </a>
          )}
          {contactConfig.cvUrl && (
            <a href={contactConfig.cvUrl} target="_blank" rel="noreferrer">
              <FileText size={19}/> {t('contact.viewCv')} <ArrowUpRight size={14}/>
            </a>
          )}
        </div>
        <div className="hero-bottom">
          <p>{t('hero.intro')}</p>
          <a href="#projects" className="explore">{t('hero.work')}<ArrowDown size={19}/></a>
        </div>
      </div>
    </section>
  );
}
