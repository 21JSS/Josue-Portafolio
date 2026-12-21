import { motion, useTransform, type MotionValue } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Euler } from 'three/src/math/Euler.js';
import { Matrix4 } from 'three/src/math/Matrix4.js';

export function Portrait({ x, y }: { x: MotionValue<number>; y: MotionValue<number> }) {
  const { t } = useTranslation();
  // Three.js and CSS use the same column-major order for a 4×4 transform.
  const pose = useTransform(() => {
    const rotation = new Euler(-y.get() * .014, x.get() * .032, 0);
    const matrix = new Matrix4().makeRotationFromEuler(rotation);
    matrix.setPosition(x.get() * 7, 0, 0);
    return `matrix3d(${matrix.elements.join(',')})`;
  });

  return (
    <div className="hero-portrait">
      <motion.img className="cutout" style={{ transform: pose }}
        src="/josue-studio.webp" alt={t('hero.photoAlt')} width="1254" height="1254"
        fetchPriority="high" draggable="false"/>
    </div>
  );
}
