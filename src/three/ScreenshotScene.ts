import { Group, MathUtils, PerspectiveCamera, Scene, Vector3 } from 'three';
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js';

// Render the original images at browser resolution, even on devices without WebGL.
export function mountScreenshots(host: HTMLButtonElement, portrait: boolean) {
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 1, 5000);
  const renderer = new CSS3DRenderer();
  const stack = new Group();
  scene.add(stack);

  const screens = Array.from(host.querySelectorAll('.still-shots img'), (source, index) => {
    const img = source.cloneNode() as HTMLImageElement;
    img.loading = 'eager';
    const screen = new CSS3DObject(img);
    img.style.pointerEvents = 'none';
    img.style.zIndex = String(2 - index);
    stack.add(screen);
    return screen;
  });
  renderer.domElement.className = 'project-scene';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  // x and y follow the pointer. z interpolates between rest and focus.
  const pointer = new Vector3();
  const target = new Vector3();
  let width = 0, height = 0, scroll = 0, targetScroll = 0;
  let visible = false, frame = 0, lastTime = 0;
  let entrance = 1;

  function render(now: number) {
    frame = 0;
    if (!visible || !width || !height) return;
    const dt = MathUtils.clamp((now - lastTime) / 1000, 0, .05);
    lastTime = now;
    pointer.lerp(target, 1 - Math.exp(-10 * dt));
    scroll = MathUtils.damp(scroll, targetScroll, 9, dt);
    entrance = MathUtils.damp(entrance, 0, 5, dt);
    const {x, y, z: focus} = pointer;
    const drift = scroll * (1 - focus);
    stack.rotation.set(drift * .2 + y * .115 + entrance * .38, x * .2, (.052 * drift - .025) * (1 - focus));
    stack.position.set(x * width * .018, height * (drift * .025 - entrance * .32), height * (.085 * focus - .28 * entrance));

    screens.forEach((screen, index) => {
      const side = index ? 1 : -1;
      if (portrait) {
        screen.rotation.set(0, -side * .13, -side * (.105 - focus * .065 + entrance * .25));
        screen.position.set(side * width * (.14 + focus * .018 - entrance * .07), side * height * (.018 + drift * .033), -index * 12);
      } else {
        screen.rotation.set(0, side * .09 * (1 - focus), -side * (index ? .085 : .023) * (1 - focus + entrance * 2));
        screen.position.set(side * width * (index ? .075 : .032) * (1 - focus), -side * height * (.018 + drift * .035), -index * height * .12);
      }
    });
    renderer.render(scene, camera);
    host.classList.add('scene-ready');
    if (pointer.distanceToSquared(target) > .000001 || Math.abs(scroll - targetScroll) > .001 || entrance > .001) {
      frame = requestAnimationFrame(render);
    }
  }

  function requestRender() {
    if (document.hidden || !visible || frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(render);
  }

  function measureScroll() {
    if (!visible) return;
    const center = host.getBoundingClientRect().top + height / 2;
    targetScroll = MathUtils.clamp(1 - center * 2 / window.innerHeight, -1, 1);
    requestRender();
  }

  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.position.z = height / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)));
    camera.updateProjectionMatrix();
    measureScroll();
  }

  function move(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || !width || !height) return;
    const rect = host.getBoundingClientRect();
    target.set((e.clientX - rect.left) / width * 2 - 1, (e.clientY - rect.top) / height * 2 - 1, 1);
    requestRender();
  }
  function focus() { target.set(0, 0, 1); requestRender(); }
  function reset() { target.set(0, 0, 0); requestRender(); }

  function resume() {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      target.set(0, 0, 0);
    } else {
      resize();
    }
  }

  const size = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) measureScroll();
  });
  size.observe(host);
  visibility.observe(host);
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('resize', measureScroll);
  window.addEventListener('scroll', measureScroll, { passive: true });
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerleave', reset);
  host.addEventListener('focus', focus);
  host.addEventListener('blur', reset);

  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    visibility.disconnect();
    document.removeEventListener('visibilitychange', resume);
    window.removeEventListener('resize', measureScroll);
    window.removeEventListener('scroll', measureScroll);
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerleave', reset);
    host.removeEventListener('focus', focus);
    host.removeEventListener('blur', reset);
    host.classList.remove('scene-ready');
    renderer.domElement.remove();
    stack.clear();
  };
}
