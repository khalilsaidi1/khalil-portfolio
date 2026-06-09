export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/khalil-saidi-b00ba3311/',
  github: 'https://github.com/',
  email: 'lilka.saidi@gmail.com',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const STATS = [
  { value: 5, suffix: '+', label: 'Projects Completed' },
  { value: 12, suffix: '+', label: 'Technologies Used' },
  { value: 6, suffix: '', label: 'Areas of Expertise' },
]

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 88 },
      { name: 'JavaScript', level: 82 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'PHP', level: 85 },
      { name: 'Symfony', level: 80 },
      { name: 'Java', level: 78 },
    ],
  },
  {
    title: 'Desktop Development',
    skills: [
      { name: 'C++', level: 80 },
      { name: 'Qt Designer', level: 75 },
    ],
  },
  {
    title: 'Database',
    skills: [{ name: 'MySQL', level: 82 }],
  },
  {
    title: 'Networking',
    skills: [
      { name: 'Cisco', level: 72 },
      { name: 'Packet Tracer', level: 75 },
    ],
  },
  {
    title: 'Other',
    skills: [
      { name: 'MVC Architecture', level: 85 },
      { name: 'OOP', level: 88 },
      { name: 'Software Engineering', level: 84 },
    ],
  },
]

export type Project = {
  title: string
  description: string
  tech: string[]
}

export const PROJECTS: Project[] = [
  {
    title: 'OutdoorEscape',
    description:
      'E-commerce platform for buying, selling, and renting camping products and outdoor equipment.',
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MVC', 'MySQL'],
  },
  {
    title: 'AutoGenius',
    description:
      'Desktop application designed to manage car repair garage services and operations.',
    tech: ['C++', 'Qt Designer'],
  },
  {
    title: 'Exodia',
    description: '2D prototype mini-game developed in C using SDL.',
    tech: ['C', 'SDL'],
  },
  {
    title: 'CodeQuest',
    description:
      'Educational platform designed to help users learn programming at all levels through interactive experiences.',
    tech: ['Symfony', 'Java'],
  },
  {
    title: 'Networking & Administration Project',
    description:
      'Network infrastructure and administration projects using Cisco Packet Tracer.',
    tech: ['Cisco', 'Networking', 'Packet Tracer'],
  },
]

export const TIMELINE = [
  {
    period: '2022 — Present',
    title: 'Software Engineering Studies',
    org: 'ESPRIT',
    description:
      'Pursuing a Software Engineering degree, focusing on software development, algorithms, databases, and modern engineering practices.',
  },
  {
    period: '2023 — 2024',
    title: 'Academic Projects',
    org: 'Web, Desktop & Game Development',
    description:
      'Built full-stack web platforms, desktop applications with C++/Qt, and a 2D game in C with SDL — applying MVC, OOP, and clean architecture.',
  },
  {
    period: 'Ongoing',
    title: 'Technical Learning Journey',
    org: 'Self-driven Growth',
    description:
      'Continuously learning new frameworks, networking with Cisco, and refining problem-solving and software engineering skills.',
  },
]
