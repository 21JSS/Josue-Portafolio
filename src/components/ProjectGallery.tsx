import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Expand, Images, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Project } from '../data/projects';

export function ProjectGallery({ project }: { project: Project }) {
  const { t } = useTranslation();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const near = useInView(trigger, { once: true, margin: '180px' });
  const reduced = useReducedMotion();
  const { screenshots, id } = project;
  const key = 'projects.items.' + id;
  const title = t(key + '.title');
  const caption = active === null ? '' : t(key + '.screens.' + active);

  useEffect(() => {
    const host = trigger.current;
    if (!near || !host || reduced) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import('../three/ScreenshotScene').then(({ mountScreenshots }) => {
      if (!cancelled) dispose = mountScreenshots(host, id === 'economize');
    }).catch(() => {
      // The static preview and native dialog also work without the 3D bundle.
    });
    return () => { cancelled = true; dispose?.(); };
  }, [id, near, reduced]);

  function step(direction: number) {
    setZoomed(false);
    setActive(i => ((i ?? 0) + direction + screenshots.length) % screenshots.length);
  }

  return (
    <>
      <button type="button" ref={trigger} className={'preview ' + id}
        aria-haspopup="dialog" aria-label={t('projects.open', {title})}
        onClick={() => { setActive(0); dialog.current?.showModal(); }}>
        <span className="still-shots" aria-hidden="true">
          {screenshots.slice(0, 2).map(file => (
            <img key={file} src={'/projects/' + file} loading="lazy" decoding="async" alt=""/>
          ))}
        </span>
        <span className="photo-count" aria-hidden="true"><Images size={16}/>{screenshots.length}</span>
        <span className="photo-expand" aria-hidden="true"><Expand size={17}/></span>
      </button>
      <dialog ref={dialog} className="project-dialog" aria-label={title}
        onClose={() => { setActive(null); setZoomed(false); }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (zoomed && event.target instanceof HTMLDivElement) return;
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}>
        <div className="gallery-heading">
          <strong>{title}</strong>
          <button type="button" aria-label={t(zoomed ? 'projects.fit' : 'projects.zoom')}
            onClick={() => setZoomed(value => !value)}>
            {zoomed ? <ZoomOut/> : <ZoomIn/>}
          </button>
          <button type="button" aria-label={t('projects.close')} onClick={() => dialog.current?.close()}><X/></button>
        </div>
        <div key={active} className={zoomed ? 'gallery-stage zoomed' : 'gallery-stage'}
          tabIndex={zoomed ? 0 : undefined}
          onTouchStart={e => { startX.current = !zoomed && e.touches.length === 1 ? e.touches[0].clientX : null; }}
          onTouchCancel={() => { startX.current = null; }}
          onTouchEnd={e => {
            if (startX.current === null) return;
            const delta = startX.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 55) step(Math.sign(delta));
            startX.current = null;
          }}>
          {active !== null && (
            <motion.img src={'/projects/' + screenshots[active]} alt={caption}
              initial={{ opacity: .3, scale: .97 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduced ? 0 : .26 }} draggable="false"/>
          )}
        </div>
        <div className="gallery-controls">
          <button type="button" aria-label={t('projects.previous')} onClick={() => step(-1)}><ArrowLeft/></button>
          <span aria-live="polite" aria-atomic="true">
            <b>{(active ?? 0) + 1} / {screenshots.length}</b> {caption}
          </span>
          <button type="button" aria-label={t('projects.next')} onClick={() => step(1)}><ArrowRight/></button>
        </div>
      </dialog>
    </>
  );
}
