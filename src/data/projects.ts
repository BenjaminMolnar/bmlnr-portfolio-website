export type Project = {
  slug: string;
  year: string;
  featured: boolean;
  tech: string[];
  links: { live?: string; github?: string };
  cover: string;
  gallery: { src: string; captionKey: string }[];
};

export const projects: Project[] = [
  {
    slug: 'gemer-grand-slam',
    year: '2025',
    featured: true,
    tech: ['React', 'Vite', 'Java', 'Spring Boot', 'PostgreSQL'],
    links: { github: 'https://github.com/BenjaminMolnar/gemer-grand-slam' },
    cover: '/images/projects/gemer-grand-slam/cover.jpg',
    gallery: [
      { src: '/images/projects/gemer-grand-slam/draw.jpg', captionKey: 'draw' },
      { src: '/images/projects/gemer-grand-slam/admin.jpg', captionKey: 'admin' },
    ],
  },
];
