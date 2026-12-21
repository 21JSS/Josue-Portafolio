import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, BriefcaseBusiness, CodeXml, LayoutGrid, Mail, UserRound } from 'lucide-react';

const links = [
  { id: 'projects', Icon: LayoutGrid },
  { id: 'about', Icon: UserRound },
  { id: 'skills', Icon: CodeXml },
  { id: 'experience', Icon: BriefcaseBusiness },
  { id: 'contact', Icon: Mail },
];
const sections = ['hero', ...links.map(link => link.id)];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const nextLanguage = i18n.language === 'es' ? 'en' : 'es';

  useEffect(() => {
    const elements = sections.map(id => document.getElementById(id)!);
    function update() {
      setScrolled(window.scrollY > 24);
      const current = elements.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .32);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? 'contact' : current.at(-1)?.id ?? 'hero');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className={scrolled ? 'topbar scrolled' : 'topbar'}>
      <a href="#main-content" className="sr-only focus:not-sr-only">{t('a11y.skipToContent')}</a>
      <nav className="navigation" aria-label={t('nav.label')}>
        <a className="brand" href="#hero" aria-label={t('nav.home')}>
          Joss<span>.dev</span>
        </a>
        <div className="nav-links">
          {links.map(({id, Icon}) => (
            <a key={id} href={'#' + id} aria-label={t('nav.' + id)} title={t('nav.' + id)}
              aria-current={active === id ? 'location' : undefined}>
              <Icon className="nav-icon" size={18} aria-hidden="true"/>
              <span>{t('nav.' + id)}</span>
              {id === 'contact' && <ArrowUpRight className="nav-arrow" size={15} aria-hidden="true"/>}
            </a>
          ))}
        </div>
        <button className="language" onClick={() => i18n.changeLanguage(nextLanguage)}
          aria-label={nextLanguage === 'en' ? 'Switch to English' : 'Cambiar a español'}>
          <span lang="es" className={nextLanguage === 'en' ? 'selected' : ''}>ES</span>
          <span aria-hidden="true">/</span>
          <span lang="en" className={nextLanguage === 'es' ? 'selected' : ''}>EN</span>
        </button>
      </nav>
    </header>
  );
}
