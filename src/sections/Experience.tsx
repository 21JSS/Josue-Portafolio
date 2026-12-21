import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { experience } from '../data/experience';
import { BriefcaseBusiness, GraduationCap } from 'lucide-react';

export function Experience() {
  const { t } = useTranslation();
  return (
    <section id="experience" className="shell block-section" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{t('experience.title')}<span>.</span></h2>
      <ol className="timeline">
        {experience.map(item => (
          <motion.li key={item.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }} viewport={{ once: true }}>
            <div className="period">
              {item.type === 'work' ? <BriefcaseBusiness/> : <GraduationCap/>}
              {item.startDate} — {item.endDate ?? t('experience.present')}
            </div>
            <div>
              <h3>{t(item.key + '.title')}</h3>
              <strong>{item.organization}</strong>
              <p>{t(item.key + '.description')}</p>
              <details>
                <summary>{t('experience.details')}</summary>
                <ul className="features">
                  {(t(item.key + '.responsibilities', { returnObjects: true }) as string[]).map(text =>
                    <li key={text}>{text}</li>)}
                </ul>
              </details>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
