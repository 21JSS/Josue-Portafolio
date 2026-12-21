import { useTranslation } from 'react-i18next';
import { ArrowUpRight, FileText } from 'lucide-react';
import { contactConfig } from '../data/socialLinks';

export function About() {
  const { t } = useTranslation();
  return (
    <section id="about" className="shell block-section profile" aria-labelledby="about-heading">
      <h2 id="about-heading">{t('about.title')}<span>.</span></h2>
      <div>
        <p>{t('about.description')}</p>
        <p>{t('about.focusText')}</p>
        {contactConfig.cvUrl && <a className="action secondary" href={contactConfig.cvUrl} target="_blank" rel="noreferrer">
          <FileText size={18}/>{t('contact.viewCv')}<ArrowUpRight size={16}/>
        </a>}
      </div>
    </section>
  );
}
