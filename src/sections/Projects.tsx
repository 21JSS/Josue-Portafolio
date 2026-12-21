import { useTranslation } from 'react-i18next';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';

const github = socialLinks.find(link => link.id === 'github');

export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" className="shell block-section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{t('projects.title')}<span>.</span></h2>
      <div className="work-grid">
        {projects.filter(project => project.featured).map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index}/>
        ))}
      </div>
      {github?.url && (
        <a className="action all-projects" href={github.url + '?tab=repositories'} target="_blank" rel="noreferrer">
          {t('projects.all')}<ArrowUpRight size={17}/>
        </a>
      )}
    </section>
  );
}
