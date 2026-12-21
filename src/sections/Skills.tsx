import { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { TechIcon } from '../components/TechIcon';
import { skills } from '../data/skills';

const categories = ['all', 'frontend', 'backend', 'language', 'database', 'tools'] as const;

export function Skills() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<typeof categories[number]>('all');
  return (
    <section id="skills" className="shell block-section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">{t('skills.title')}<span>.</span></h2>
      <div className="filters" role="group" aria-label={t('skills.subtitle')}>
        {categories.map(category =>
          <button key={category} aria-pressed={category === selected} onClick={() => setSelected(category)}>
            {t('skills.categories.' + category)}
          </button>)}
      </div>
      <ul className="skill-grid">
        {skills.filter(skill => selected === 'all' || skill.category === selected).map(skill => (
          <motion.li layout="position" key={skill.name} initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .28 }}>
            <TechIcon {...skill}/>
            <div>
              {skill.name}
              <small>{skill.level ? t('skills.levels.' + skill.level) :
                t('skills.usedAt', { organization: skill.organization })}</small>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
