// src/data/civilData.js
import { FaBuilding, FaHome, FaRoad, FaRulerCombined, FaHardHat, FaUsers } from 'react-icons/fa';

export const civilStats = [
  { value: '25+', label: 'Building Projects' },
  { value: '10+', label: 'Road Projects' },
  { value: '10Cr+', label: 'Projects Value' },
  { value: '99%', label: 'Safety Record' }
];

export const civilServices = [
  {
    icon: <FaBuilding />,
    title: 'Commercial Building',
    description: 'Design and construction of commercial structures including offices, retail spaces, and industrial buildings.'
  },
  {
    icon: <FaHome />,
    title: 'Residential Construction',
    description: 'Custom home designs, multi-family residences, and residential community planning.'
  },
  {
    icon: <FaRoad />,
    title: 'Roadway Infrastructure',
    description: 'Highway design, road construction, and transportation infrastructure development.'
  },
  {
    icon: <FaRulerCombined />,
    title: 'Building Planning',
    description: 'Comprehensive architectural planning and structural design services.'
  }
];

export const civilProjects = [
  {
    title: 'Downtown Commercial Complex',
    type: 'Commercial',
    description: '15-story mixed-use building with retail and office spaces',
    image: '/images/commercial-building.jpg'
  },
  {
    title: 'Residential Subdivision',
    type: 'Residential',
    description: '50-unit residential community with infrastructure',
    image: '/images/residential-project.jpg'
  }
];