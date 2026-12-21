import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { Project } from '../data/projects';
import { GithubIcon } from './SocialBrandIcons';
import { ProjectGallery } from './ProjectGallery';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation();
  const key = 'projects.items.' + project.id;
  const features = t(key + '.features', { returnObjects: true }) as string[];
  return (
    <motion.article className="work-card" initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }}
      transition={{ duration: .5, delay: index * .09 }}>
      {project.screenshots.length > 0 && <ProjectGallery project={project}/>}
      <div className="work-copy">
        <div className="work-title">
          <h3>{t(key + '.title')}</h3>
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer"
              aria-label={t('projects.code') + ' — ' + t(key + '.title')}>
              <GithubIcon size={17}/><span>{t('projects.code')}</span><ArrowUpRight size={15}/>
            </a>
          )}
        </div>
        <p>{t(key + '.description')}</p>
        <ul className="tech-list">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <details>
          <summary>{t('projects.details')}<Plus size={19}/></summary>
          <h4>{t('projects.challenge')}</h4>
          <p>{t(key + '.problem')}</p>
          <h4>{t('projects.functions')}</h4>
          <ul className="features">{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        </details>
      </div>
    </motion.article>
  );
}
