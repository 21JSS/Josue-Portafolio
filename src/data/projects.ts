export interface Project {
  id: 'economize' | 'inventory' | 'masterphone' | 'launch' | 'imageRecognition';
  tech: string[];
  repoUrl?: string;
  screenshots: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'economize',
    screenshots: ['economize-sales.webp', 'economize-setup.webp'],
    tech: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt'],
    repoUrl: 'https://github.com/21JSS/Economize',
    featured: true,
  },
  {
    id: 'inventory',
    screenshots: ['mycard-inventory.jpg', 'mycard-login.jpg'],
    tech: ['JavaScript', 'PHP', 'MySQL', 'Python', 'jsQR'],
    repoUrl: 'https://github.com/21JSS/Inventario_MyCard',
    featured: true,
  },
  {
    id: 'masterphone',
    screenshots: ['masterphone-catalog.jpg', 'masterphone-cart.jpg'],
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    repoUrl: 'https://github.com/21JSS/Masterphone',
    featured: true,
  },
  {
    id: 'launch',
    screenshots: ['aurora-descent.webp', 'aurora-splash.webp', 'aurora-capsule.webp'],
    tech: ['Unity', 'C#'],
    repoUrl: 'https://github.com/21JSS/Nasa-Space-Challenge-Design-Game/tree/SpaceSimulatorv1.3',
    featured: true,
  },
  {
    id: 'imageRecognition',
    screenshots: [],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'NumPy'],
    featured: false,
  },
];
