import { MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Projects } from './sections/Projects';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

function App() {
  const { t } = useTranslation();
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Joss.dev</span>
        <a href="#hero">{t('footer.top')} <ArrowUp size={16}/></a>
      </footer>
    </MotionConfig>
  );
}

export default App;
