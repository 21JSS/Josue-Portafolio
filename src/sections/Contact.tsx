import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { contactConfig, socialLinks } from '../data/socialLinks';

export function Contact() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactConfig.email);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="shell block-section">
        <h2 id="contact-heading">{t('contact.headline')}<span>?</span></h2>
        <p>{t('contact.description')}</p>
        <div className="email">
          <a href={'mailto:' + contactConfig.email}>{contactConfig.email}<ArrowUpRight/></a>
          <button onClick={copyEmail} aria-label={t('contact.copy')} title={t('contact.copy')}>
            {status === 'copied' ? <Check size={19}/> : <Copy size={19}/>}
          </button>
        </div>
        <div role="status">{status !== 'idle' && t('contact.' + status)}</div>
        <div className="socials">
          {socialLinks.filter(link => link.url && link.isExternal).map(link =>
            <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
              <link.Icon/>{link.name}<ArrowUpRight size={16}/>
            </a>)}
          {contactConfig.cvUrl && <a href={contactConfig.cvUrl} target="_blank" rel="noreferrer">
            {t('contact.viewCv')}<ArrowUpRight size={16}/>
          </a>}
        </div>
      </div>
    </section>
  );
}
