import {
  FaJava,
  FaCuttlefish,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaServer,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaRocket,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt
} from 'react-icons/fa';
import { SiTailwindcss, SiSpringboot, SiMysql, SiMongodb, SiPostman, SiIntellijidea } from 'react-icons/si';

export const skillGroups = [
  {
    title: 'Programming',
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'C', icon: FaCuttlefish },
      { name: 'JavaScript', icon: FaJs }
    ]
  },
  {
    title: 'Frontend',
    items: [
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'React', icon: FaReact }
    ]
  },
  {
    title: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'REST API', icon: FaServer }
    ]
  },
  {
    title: 'Database',
    items: [
      { name: 'mySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb }
    ]
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'VS Code', icon: FaCode },
      { name: 'Postman', icon: SiPostman },
      { name: 'IntelliJ IDEA', icon: SiIntellijidea }
    ]
  }
];

export const projects = [
  {
    title: 'TaskFlow Planner',
    description: 'A collaborative productivity dashboard for managing daily tasks with drag-and-drop boards and secure auth.',
    image: '/projects/taskflow.svg',
    tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
    liveDemo: 'https://example.com/taskflow',
    github: 'https://github.com/neha-9777'
  },
  {
    title: 'StudySpark',
    description: 'A modern learning platform featuring course notes, quizzes, and progress tracking for students.',
    image: '/projects/studyspark.svg',
    tech: ['React', 'Tailwind', 'MongoDB', 'REST API'],
    liveDemo: 'https://example.com/studyspark',
    github: 'https://github.com/yourname/studyspark'
  },
  {
    title: 'Pulse Commerce',
    description: 'An e-commerce web app with a clean storefront, cart flow, and admin insights for quick launches.',
    image: '/projects/pulse-commerce.svg',
    tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
    liveDemo: 'https://example.com/pulse-commerce',
    github: 'https://github.com/yourname/pulse-commerce'
  },
  {
    title: 'CodeConnect',
    description: 'A developer networking platform to share projects, discover opportunities, and connect with peers.',
    image: '/projects/codeconnect.svg',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT'],
    liveDemo: 'https://example.com/codeconnect',
    github: 'https://github.com/yourname/codeconnect'
  }
];

export const educationTimeline = [
  {
    degree: 'B.Tech in Computer Science',
    college: 'ABC Institute of Technology',
    year: '2024',
    cgpa: '8.7 / 10'
  },
  {
    degree: 'Higher Secondary Education',
    college: 'XYZ Senior Secondary School',
    year: '2020',
    cgpa: '88%'
  }
];

export const certifications = [
  { title: 'Java Programming', issuer: 'Coursera' },
  { title: 'Full Stack Web Development', issuer: 'Udemy' },
  { title: 'Data Structures & Algorithms', issuer: 'Coding Ninjas' }
];

export const contactLinks = [
  { label: 'Email', value: 'neha@example.com', href: 'mailto:pathanneha752@hmail.com', icon: FaEnvelope },
  { label: 'Phone', value: '+91 9934983377', href: 'tel:+919934983377', icon: FaPhoneAlt },
  { label: 'LinkedIn', value: 'linkedin.com/in/yourname', href: 'https://linkedin.com/in/yourname', icon: FaLinkedin },
  { label: 'GitHub', value: 'github.com/yourname', href: 'https://github.com/yourname', icon: FaGithub }
];
