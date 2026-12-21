# JOSS.DEV — Portafolio de Josué

Portafolio personal de una sola página para presentar mi perfil como desarrollador, mis proyectos, habilidades, trayectoria y datos de contacto. La interfaz está disponible en español e inglés.

## Tecnologías y lenguajes

- **TypeScript**: tipos para componentes, propiedades y datos de proyectos/experiencia.
- **React 19**: interfaz construida con componentes reutilizables y hooks.
- **Vite**: servidor local de desarrollo y empaquetado para producción.
- **Tailwind CSS 4**: utilidades de estilo responsivas y tokens de color definidos en `src/index.css`.
- **Three.js** mueve el retrato y anima las capturas de los proyectos con una cámara en perspectiva y `CSS3DRenderer`.
- **Motion**: entradas y transiciones al aparecer los elementos en pantalla.
- **i18next + react-i18next**: textos traducibles en `src/i18n/locales/es.json` y `en.json`.
- **Lucide React**: iconos de navegación, contacto, tecnologías y línea de tiempo.
- **HTML y CSS**: estructura semántica, accesibilidad, animaciones CSS y diseño adaptable.

El sitio funciona sin servidor de aplicaciones. La sección de contacto permite copiar la dirección de correo o abrir el cliente de correo del visitante.

## Qué contiene

- **Portada** con retrato de estudio, sombras interactivas y enlaces a GitHub, el CV y los proyectos.
- **Proyectos** con galerías de capturas, zoom, tecnologías, funciones y enlaces a los repositorios públicos de GitHub.
- **Sobre mí**, **habilidades**, **experiencia y educación** y **contacto** como secciones independientes.
- **Navegación** con accesos directos por texto en escritorio e iconos en móvil, selector de idioma, soporte para movimiento reducido y estados de foco visibles.
- **Tema visual oscuro** en gris carbón con detalles dorados.

## Estructura del código

```text
src/
├── components/       Elementos reutilizables: navbar, botones, tarjetas e iconos
├── data/             Contenido tipado de proyectos, experiencia, habilidades y redes
├── i18n/             Configuración y traducciones español/inglés
├── sections/         Secciones principales de la página
├── three/            Escena de las capturas de proyectos
├── studio.css        Portada y navegación
├── sections.css      Estilos de las demás secciones
├── App.tsx           Orden de las secciones y pie de página
└── index.css         Tema, tokens, estilos base, utilidades y accesibilidad
public/
├── projects/         Capturas de las aplicaciones y del simulador
├── josue-profile.webp Fotografía original
└── josue-studio.webp  Retrato de portada con fondo transparente
```

## Empezar en local

Necesitas Node.js y npm instalados. Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Vite mostrará la dirección local en la terminal (normalmente `http://localhost:5173`). Para preparar una versión de producción:

```bash
npm run build
npm run preview
```

Para revisar el estilo estático del código:

```bash
npm run lint
```

## Cómo personalizarlo

- **Colores y tipografía**: cambia los tokens `--color-*` de `src/index.css`. Algunos componentes también tienen clases Tailwind con colores hexadecimales para que sus estados visuales coincidan.
- Para **agregar capturas**, guarda las imágenes en `public/projects/`, incluye sus nombres en `screenshots` en `src/data/projects.ts` y añade las descripciones en el mismo orden en `projects.items.<id>.screens` de ambos archivos de idioma.
- **Experiencia y estudios**: modifica `src/data/experience.ts`; los textos viven bajo `experience.items` en los archivos de idioma.
- **Habilidades**: actualiza `src/data/skills.ts`.
- **Redes**: edita `src/data/socialLinks.tsx`.
- Para cambiar el **retrato**, sustituye `public/josue-studio.webp` por una imagen cuadrada con fondo transparente. Si cambias la ruta, actualízala en `src/components/Portrait.tsx` y en la precarga de `index.html`.
- Para editar el **título de la portada**, cambia `hero.role` en ambos archivos de idioma. La portada y el título de la pestaña usan el mismo texto.
- Para ajustar el **movimiento**, revisa los valores de rotación de Three.js en `src/components/Portrait.tsx` y los desplazamientos de la sombra en `src/sections/Hero.tsx`.
- **Secciones**: cada componente en `src/sections/` controla su estructura y comportamiento. `src/App.tsx` determina el orden de aparición.

## Ruta de aprendizaje recomendada

1. Aprende **HTML semántico y CSS**: estructura de página, Flexbox, Grid, media queries y accesibilidad básica.
2. Aprende **JavaScript moderno**: módulos, arrays, objetos, funciones, promesas y eventos.
3. Aprende **TypeScript**: tipos, interfaces, uniones y tipado de propiedades.
4. Aprende **React**: componentes, props, estado, hooks y composición; después estudia enrutamiento si el proyecto crece.
5. Aprende **Tailwind CSS** leyendo las clases del markup y convierte estilos repetidos en componentes/tokens.
6. Aprende **animación de interfaz** con Motion y respeta `prefers-reduced-motion`.
7. Aprende **Three.js** con escenas, cámara, geometría, materiales y luces; luego React Three Fiber y Drei para declararlo desde React.
8. Aprende **Vite, npm, Git y despliegue** para ejecutar, compilar y publicar el sitio.

## Recursos oficiales

- [React: aprender](https://react.dev/learn)
- [TypeScript: Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Vite: guía](https://vite.dev/guide/)
- [Tailwind CSS: documentación](https://tailwindcss.com/docs)
- [Three.js: manual](https://threejs.org/manual/)
- [React Three Fiber: documentación](https://r3f.docs.pmnd.rs/)
- [Motion para React](https://motion.dev/docs/react)
- [i18next: documentación](https://www.i18next.com/)

## Cambios visuales recientes

- La portada usa una versión de la foto retocada con IA para simular luz de estudio. El proyecto conserva el archivo original por separado.
- El título «DEVELOPER» combina letras doradas y un contorno fino sobre el retrato en escritorio. En móvil se muestra en dorado sólido.
- Cada tarjeta carga la escena de Three.js cuando se acerca a la pantalla. Con movimiento reducido se conserva la galería estática. Usa las flechas del teclado, los botones o un gesto horizontal para cambiar de imagen. Con el zoom activo puedes recorrer la captura ampliada.

## Origen de las capturas

- **Economize** usa dos capturas locales de la aplicación Android.
- **MyCard** y **Masterphone** muestran las interfaces originales ejecutadas localmente con datos de ejemplo.
- **Aurora / Artemis** usa tres escenas de la [documentación del simulador en GitHub](https://github.com/21JSS/Nasa-Space-Challenge-Design-Game/tree/SpaceSimulatorv1.3/Documentation/Visuals).

## Scripts disponibles

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor local con recarga rápida |
| `npm run build` | Comprobación TypeScript y compilación de producción |
| `npm run preview` | Vista local del build de producción |
| `npm run lint` | ESLint sobre el proyecto |
