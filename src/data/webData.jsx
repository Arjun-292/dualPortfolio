// src/data/webData.js
import { FaReact, FaNodeJs, FaPython, FaAws, FaDatabase, FaPhp, FaLaravel } from 'react-icons/fa';
import { SiCodeigniter, SiExpress, SiJavascript, SiMongodb, SiPostgresql, SiTypescript, SiTailwindcss } from 'react-icons/si';
import Onlineking from '../assets/onlineking.png';
import Medusys from '../assets/medusys.png';
import Kardify from '../assets/kardify.png';
import Nparrots from '../assets/nparrots.png';
import Skinocare from '../assets/skinocare.png';
import Turbosteel from '../assets/turbosteel.png';
import Swansilk from '../assets/swansilk.png';
import Matrix from '../assets/matrix.png';
import Skysecure from '../assets/skysecure.png';
import MatrixLanding from '../assets/matrixlanding.png';
import MatrixPayroll from '../assets/mhrpayroll.png';
import { TbBrandMysql, TbBrandNextjs } from 'react-icons/tb';

export const techStack = [
  { icon: <FaReact />, name: 'React' },
  { icon: <TbBrandNextjs />, name: 'Next' },
  { icon: <SiExpress />, name: 'Express' },
  // { icon: '', name: 'Hapi' },
  { icon: <SiJavascript />, name: 'JavaScript' },
  { icon: <SiTypescript />, name: 'TypeScript' },
  { icon: <FaNodeJs />, name: 'Node.js' },
  { icon: <FaPhp />, name: 'PHP' },
  { icon: <FaLaravel />, name: 'Laravel' },
  { icon: <SiCodeigniter />, name: 'CodeIgniter' },
  { icon: <TbBrandMysql />, name: 'My-Sql' },
  { icon: <SiMongodb />, name: 'MongoDB' },
  { icon: <SiPostgresql />, name: 'PostgreSQL' },
  { icon: <FaAws />, name: 'AWS' },
  { icon: <SiTailwindcss />, name: 'Tailwind' }
];

export const webProjects = [
  // {
  //   title: 'Construction Management System',
  //   description: 'Full-stack application for construction project management',
  //   technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
  //   image: '/images/project1.jpg',
  //   demoUrl: '#',
  //   githubUrl: '#'
  // },
  {
    title: 'Online King E-commerce Platform',
    description: 'Modern e-commerce solution with real-time inventory',
    technologies: ['React', 'Node', 'MySql', 'AWS'],
    image: Onlineking,
    demoUrl: 'https://www.onlineking.in/',
    githubUrl: '#'
  },
  {
    title: 'Medusys CMS Web and Mobile App',
    description: 'Modern CMS solution with real-time Updates',
    technologies: ['HTML/CSS', 'CodeIgniter', 'MySql'],
    image: Medusys,
    demoUrl: 'https://www.medusys.in/',
    githubUrl: '#'
  },
  {
    title: 'Kardify E-commerce Platform',
    description: 'Modern e-commerce solution with real-time inventory for a Car Accessories Store',
    technologies: ['Next', 'Node', 'MySql', 'AWS'],
    image: Kardify,
    demoUrl: 'https://www.kardify.in/',
    githubUrl: '#'
  },
  {
    title: 'Nparrots E-Learning Platform',
    description: 'Modern E-Learning Management System with real-time class monitoring and live classes',
    technologies: ['Codeigniter 4', 'HTML5', 'CSS3', 'MySql'],
    image: Nparrots,
    demoUrl: 'https://jayblues.in/LMS/',
    githubUrl: '#'
  },
  {
    title: 'Skinocare E-Commerce Platform',
    description: 'Modern e-commerce solution for a Skin Care Products Store',
    technologies: ['Node', 'Express', 'MongoDB', 'AWS', 'React'],
    image: Skinocare,
    demoUrl: 'https://skinocareapp.com/',
    githubUrl: '#'
  },
  {
    title: 'Turbo Steel E-Info Platform',
    description: 'Modern e-info solution for a Steel Company',
    technologies: ['Node', 'Hapi', 'MySql', 'React'],
    image: Turbosteel,
    demoUrl: 'https://turbosteel.in/',
    githubUrl: '#'
  },
  {
    title: 'Swan Silk E-Commerce Platform',
    description: 'Modern e-commerce solution for a Fabric Products Store',
    technologies: ['Codeigniter 3', 'HTML5', 'CSS3', 'MySql'],
    image: Swansilk,
    demoUrl: 'https://swansilk.com/',
    githubUrl: '#'
  },

  {
    title: 'Matrix HR Technologies',
    description: 'Modern HR Tech solution for managing employee records, payroll and performance with real-time Updates and notifications',
    technologies: ['Node', 'Express', 'MongoDB', 'AWS', 'React'],
    image: MatrixLanding,
    demoUrl: 'https://matrixhrtech.com/',
    githubUrl: '#'
  },
  {
    title: 'Matrix HR CMS Web Application',
    description: 'Custom CMS solution for managing employee Compliance records and performance which includes real-time Updates and notifications, role based access',
    technologies: ['Node', 'Express', 'MongoDB', 'AWS', 'React'],
    image: Matrix,
    demoUrl: 'https://client.matrixhrtech.com/',
    githubUrl: '#'
  },
  {
    title: 'Matrix HR Payroll Web Application',
    description: 'Custom Payroll solution for managing employee payroll and performance which includes real-time Updates and notifications, Multi-Tenant role based access',
    technologies: ['Node', 'Express', 'MongoDB', 'AWS', 'React'],
    image: MatrixPayroll,
    demoUrl: 'https://https://mhr.matrixhr.tech/',
    githubUrl: '#'
  },
  {
    title: 'Sky Secure IT Procurement Platform',
    description: 'Modern website and app that simplifies and streamlines the procurement of IT and cybersecurity solutions for businesses',
    technologies: ['Node', 'Hapi', 'MySql', 'AWS', 'React'],
    image: Skysecure,
    demoUrl: 'https://skysecure.ai/',
    githubUrl: '#'
  },
];