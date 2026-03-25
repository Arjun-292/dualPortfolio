// src/data/homeData.js
import { 
  FaProjectDiagram, 
  FaUsers, 
  FaStar, 
  FaTrophy,
  FaHardHat,
  FaCode,
  FaBuilding,
  FaHome,
  FaRoad,
  FaRulerCombined,
  FaReact,
  FaNodeJs,
  FaDatabase
} from 'react-icons/fa';
import { SiTypescript, SiMongodb } from 'react-icons/si';

export const stats = [
  { icon: <FaProjectDiagram />, number: '50+', label: 'Projects Completed' },
  { icon: <FaUsers />, number: '30+', label: 'Happy Clients' },
  { icon: <FaTrophy />, number: '5', label: 'Years Experience' },
  { icon: <FaStar />, number: '4.9/5', label: 'Client Rating' }
];

export const services = [
  {
    type: 'civil',
    title: 'Civil Engineering',
    icon: <FaHardHat />,
    features: [
      'Construction Management',
      'Structural Design & Analysis',
      'Project Planning & Scheduling',
      'Site Development & Supervision'
    ],
    technologies: ['AutoCAD', 'Revit', 'STAAD Pro', 'Primavera'],
    link: '/civil-engineering'
  },
  {
    type: 'web',
    title: 'Web Development',
    icon: <FaCode />,
    features: [
      'Full-Stack Development',
      'Responsive Web Design',
      'E-commerce Solutions',
      'Web Applications'
    ],
    technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    link: '/web-development'
  }
];

export const testimonials = [
  {
    text: "Arjun delivered our commercial building project on time and under budget. His technical expertise in both engineering and software development allowed for innovative solutions that saved us significant time and resources.",
    name: "Sarah Johnson",
    position: "CEO",
    company: "Johnson Properties",
    rating: 5
  },
  {
    text: "The web application Arjun built for our construction company has streamlined our operations significantly. His dual expertise in civil engineering and software development is truly unique and valuable.",
    name: "Mike Chen",
    position: "Director",
    company: "BuildRight Construction",
    rating: 5
  },
  {
    text: "Working with Arjun was a game-changer for our infrastructure project. His ability to bridge the gap between physical construction and digital project management tools is exceptional.",
    name: "Emily Rodriguez",
    position: "Project Manager",
    company: "Urban Development Corp",
    rating: 5
  }
];