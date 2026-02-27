import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { companiesData } from '../data/companiesData';
import CompanyCard from '../components/CompanyCard';
import { 
  Building2, 
  Search, 
  Filter, 
  Trophy, 
  Users, 
  Briefcase,
  Star,
  Sparkles,
  MapPin,
  ChevronRight,
  Award,
  TrendingUp,
  X,
  Globe,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  DollarSign,
  Clock,
  Heart,
  Share2,
  Bookmark,
  Send,
  User,
  FileText,
  Upload,
  Download,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  ExternalLink
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

// Company logos with high-quality images
const companyLogos = {
  Infosys: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  Capgemini: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Capgemini_Logo.svg",
  Accenture: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
  Wipro: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
  Cognizant: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Cognizant_logo_2022.svg",
  TCS: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
  "HCL Tech": "https://upload.wikimedia.org/wikipedia/commons/9/9a/HCL_Technologies_logo.svg",
  Mahindra: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Mahindra_%26_Mahindra_logo.svg",
  Microsoft: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
  Google: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  Amazon: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  Meta: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
  IBM: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  Oracle: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
  Salesforce: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
  Adobe: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Adobe_Systems_logo.svg",
  Dell: "https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg",
  HP: "https://upload.wikimedia.org/wikipedia/commons/6/6c/HP_logo_2012.svg",
  Cisco: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo.svg",
  Intel: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282006-2020%29.svg",
  SAP: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
  VMware: "https://upload.wikimedia.org/wikipedia/commons/9/9a/VMware_logo.svg",
  Deloitte: "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte_Logo.svg",
  PwC: "https://upload.wikimedia.org/wikipedia/commons/6/6a/PricewaterhouseCoopers_Logo.svg",
  EY: "https://upload.wikimedia.org/wikipedia/commons/3/34/Ernst_%26_Young_logo.svg",
  KPMG: "https://upload.wikimedia.org/wikipedia/commons/9/92/KPMG_logo.svg",
  Netflix: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
  Spotify: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  Uber: "https://upload.wikimedia.org/wikipedia/commons/5/58/Uber_logo_2018.svg",
  Airbnb: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",
  Twitter: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Twitter_logo.svg",
  LinkedIn: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
  PayPal: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
  Shopify: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg",
  Slack: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
  Zoom: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Zoom_Communications_Logo.svg"
};

// Extended companies data with 30+ entries
const extendedCompaniesData = [
  // Indian IT Companies
  { 
    id: 1, 
    name: "Infosys", 
    category: "IT Services", 
    logo: companyLogos.Infosys, 
    positions: 250, 
    rating: 4.5, 
    location: "Bangalore, India", 
    founded: 1981, 
    employees: "250,000+", 
    website: "infosys.com",
    description: "Infosys is a global leader in next-generation digital services and consulting.",
    benefits: ["Competitive salary", "Health insurance", "Remote work options", "Learning programs"],
    jobs: [
      { title: "Senior Software Engineer", salary: "15-25 LPA", experience: "3-5 years" },
      { title: "Data Scientist", salary: "18-30 LPA", experience: "4-7 years" },
      { title: "Cloud Architect", salary: "25-40 LPA", experience: "7-10 years" }
    ]
  },
  { 
    id: 2, 
    name: "Capgemini", 
    category: "IT Consulting", 
    logo: companyLogos.Capgemini, 
    positions: 200, 
    rating: 4.3, 
    location: "Paris, France", 
    founded: 1967, 
    employees: "300,000+", 
    website: "capgemini.com",
    description: "Capgemini is a global leader in consulting, technology services, and digital transformation.",
    benefits: ["Global exposure", "Flexible work", "Training programs", "Bonuses"],
    jobs: [
      { title: "Consultant", salary: "12-20 LPA", experience: "2-4 years" },
      { title: "Technical Lead", salary: "20-32 LPA", experience: "5-8 years" },
      { title: "SAP Consultant", salary: "15-25 LPA", experience: "3-6 years" }
    ]
  },
  { 
    id: 3, 
    name: "Accenture", 
    category: "Professional Services", 
    logo: companyLogos.Accenture, 
    positions: 300, 
    rating: 4.6, 
    location: "Dublin, Ireland", 
    founded: 1989, 
    employees: "700,000+", 
    website: "accenture.com",
    description: "Accenture is a leading global professional services company.",
    benefits: ["Great culture", "Learning budget", "Global mobility", "Wellness programs"],
    jobs: [
      { title: "Strategy Consultant", salary: "18-28 LPA", experience: "3-6 years" },
      { title: "Technology Analyst", salary: "10-18 LPA", experience: "1-3 years" },
      { title: "Project Manager", salary: "22-35 LPA", experience: "6-9 years" }
    ]
  },
  { 
    id: 4, 
    name: "Wipro", 
    category: "IT Services", 
    logo: companyLogos.Wipro, 
    positions: 220, 
    rating: 4.4, 
    location: "Bangalore, India", 
    founded: 1945, 
    employees: "250,000+", 
    website: "wipro.com",
    description: "Wipro Limited is a leading technology services and consulting company.",
    benefits: ["Career growth", "Insurance", "Work-life balance", "Skill development"],
    jobs: [
      { title: "Software Developer", salary: "8-15 LPA", experience: "1-4 years" },
      { title: "Testing Engineer", salary: "7-12 LPA", experience: "1-3 years" },
      { title: "DevOps Engineer", salary: "12-22 LPA", experience: "3-6 years" }
    ]
  },
  { 
    id: 5, 
    name: "Cognizant", 
    category: "IT Services", 
    logo: companyLogos.Cognizant, 
    positions: 240, 
    rating: 4.4, 
    location: "Teaneck, USA", 
    founded: 1994, 
    employees: "300,000+", 
    website: "cognizant.com",
    description: "Cognizant is an American multinational technology company.",
    benefits: ["Competitive pay", "Remote work", "Learning programs", "Health benefits"],
    jobs: [
      { title: "Business Analyst", salary: "10-18 LPA", experience: "2-5 years" },
      { title: "Java Developer", salary: "9-16 LPA", experience: "2-4 years" },
      { title: "Cloud Engineer", salary: "14-24 LPA", experience: "4-7 years" }
    ]
  },
  { 
    id: 6, 
    name: "TCS", 
    category: "IT Services", 
    logo: companyLogos.TCS, 
    positions: 280, 
    rating: 4.5, 
    location: "Mumbai, India", 
    founded: 1968, 
    employees: "600,000+", 
    website: "tcs.com",
    description: "Tata Consultancy Services is an Indian multinational information technology company.",
    benefits: ["Job security", "Learning programs", "Bonuses", "Healthcare"],
    jobs: [
      { title: "System Engineer", salary: "6-12 LPA", experience: "0-3 years" },
      { title: "IT Analyst", salary: "12-20 LPA", experience: "3-6 years" },
      { title: "Architect", salary: "25-40 LPA", experience: "8-12 years" }
    ]
  },
  { 
    id: 7, 
    name: "HCL Tech", 
    category: "IT Services", 
    logo: companyLogos["HCL Tech"], 
    positions: 200, 
    rating: 4.3, 
    location: "Noida, India", 
    founded: 1976, 
    employees: "200,000+", 
    website: "hcltech.com",
    description: "HCL Technologies is an Indian multinational information technology consulting company.",
    benefits: ["Flexible hours", "Training", "Insurance", "Bonuses"],
    jobs: [
      { title: "Network Engineer", salary: "7-14 LPA", experience: "1-4 years" },
      { title: "Software Tester", salary: "6-11 LPA", experience: "1-3 years" },
      { title: "Cloud Specialist", salary: "15-25 LPA", experience: "4-8 years" }
    ]
  },
  { 
    id: 8, 
    name: "Mahindra", 
    category: "Technology", 
    logo: companyLogos.Mahindra, 
    positions: 180, 
    rating: 4.2, 
    location: "Mumbai, India", 
    founded: 1945, 
    employees: "150,000+", 
    website: "mahindra.com",
    description: "Mahindra Group is an Indian multinational conglomerate.",
    benefits: ["Stability", "Growth", "Benefits", "Work culture"],
    jobs: [
      { title: "Embedded Engineer", salary: "8-15 LPA", experience: "2-5 years" },
      { title: "Automotive Software Engineer", salary: "10-18 LPA", experience: "3-6 years" },
      { title: "Project Manager", salary: "18-30 LPA", experience: "6-10 years" }
    ]
  },
  // Global Tech Giants
  { 
    id: 9, 
    name: "Microsoft", 
    category: "Technology", 
    logo: companyLogos.Microsoft, 
    positions: 400, 
    rating: 4.8, 
    location: "Redmond, USA", 
    founded: 1975, 
    employees: "180,000+", 
    website: "microsoft.com",
    description: "Microsoft is a global leader in software, services, and solutions.",
    benefits: ["Stock options", "Health coverage", "Free food", "Learning stipend"],
    jobs: [
      { title: "Software Engineer", salary: "30-50 LPA", experience: "2-5 years" },
      { title: "Product Manager", salary: "35-60 LPA", experience: "4-8 years" },
      { title: "Azure Cloud Engineer", salary: "28-45 LPA", experience: "3-7 years" }
    ]
  },
  { 
    id: 10, 
    name: "Google", 
    category: "Technology", 
    logo: companyLogos.Google, 
    positions: 350, 
    rating: 4.9, 
    location: "Mountain View, USA", 
    founded: 1998, 
    employees: "150,000+", 
    website: "google.com",
    description: "Google is an American multinational technology company specializing in Internet services.",
    benefits: ["Great perks", "Free meals", "Gym", "Learning opportunities"],
    jobs: [
      { title: "Software Engineer", salary: "35-60 LPA", experience: "2-6 years" },
      { title: "Data Scientist", salary: "40-70 LPA", experience: "3-8 years" },
      { title: "UX Designer", salary: "25-45 LPA", experience: "2-6 years" }
    ]
  },
  { 
    id: 11, 
    name: "Amazon", 
    category: "E-commerce", 
    logo: companyLogos.Amazon, 
    positions: 500, 
    rating: 4.7, 
    location: "Seattle, USA", 
    founded: 1994, 
    employees: "1,500,000+", 
    website: "amazon.com",
    description: "Amazon is a multinational technology company focusing on e-commerce, cloud computing, and AI.",
    benefits: ["Competitive salary", "Stock options", "Career growth", "Health insurance"],
    jobs: [
      { title: "Software Development Engineer", salary: "30-55 LPA", experience: "2-6 years" },
      { title: "AWS Solutions Architect", salary: "35-65 LPA", experience: "4-9 years" },
      { title: "Product Manager", salary: "32-58 LPA", experience: "3-8 years" }
    ]
  },
  { 
    id: 12, 
    name: "Meta", 
    category: "Social Media", 
    logo: companyLogos.Meta, 
    positions: 200, 
    rating: 4.5, 
    location: "Menlo Park, USA", 
    founded: 2004, 
    employees: "70,000+", 
    website: "meta.com",
    description: "Meta builds technologies that help people connect, find communities, and grow businesses.",
    benefits: ["Great culture", "Free food", "Wellness", "Learning budget"],
    jobs: [
      { title: "Frontend Engineer", salary: "32-55 LPA", experience: "2-6 years" },
      { title: "AI/ML Engineer", salary: "40-75 LPA", experience: "3-8 years" },
      { title: "Product Designer", salary: "28-48 LPA", experience: "2-7 years" }
    ]
  },
  { 
    id: 13, 
    name: "IBM", 
    category: "IT Services", 
    logo: companyLogos.IBM, 
    positions: 280, 
    rating: 4.4, 
    location: "Armonk, USA", 
    founded: 1911, 
    employees: "280,000+", 
    website: "ibm.com",
    description: "IBM is a leading cloud platform and cognitive solutions company.",
    benefits: ["Global exposure", "Learning", "Health benefits", "Retirement"],
    jobs: [
      { title: "Cloud Consultant", salary: "18-32 LPA", experience: "3-7 years" },
      { title: "Data Engineer", salary: "16-28 LPA", experience: "2-6 years" },
      { title: "Blockchain Developer", salary: "20-35 LPA", experience: "3-8 years" }
    ]
  },
  { 
    id: 14, 
    name: "Oracle", 
    category: "Database", 
    logo: companyLogos.Oracle, 
    positions: 220, 
    rating: 4.5, 
    location: "Austin, USA", 
    founded: 1977, 
    employees: "140,000+", 
    website: "oracle.com",
    description: "Oracle offers integrated cloud applications and platform services.",
    benefits: ["Competitive pay", "Remote work", "Stock", "Insurance"],
    jobs: [
      { title: "Database Administrator", salary: "14-25 LPA", experience: "2-6 years" },
      { title: "Java Developer", salary: "15-28 LPA", experience: "2-7 years" },
      { title: "Cloud Architect", salary: "25-45 LPA", experience: "5-10 years" }
    ]
  },
  { 
    id: 15, 
    name: "Salesforce", 
    category: "CRM", 
    logo: companyLogos.Salesforce, 
    positions: 180, 
    rating: 4.6, 
    location: "San Francisco, USA", 
    founded: 1999, 
    employees: "70,000+", 
    website: "salesforce.com",
    description: "Salesforce is a cloud-based software company providing customer relationship management service.",
    benefits: ["Great culture", "Philanthropy", "Learning", "Wellness"],
    jobs: [
      { title: "Salesforce Developer", salary: "16-28 LPA", experience: "2-6 years" },
      { title: "Solution Architect", salary: "30-50 LPA", experience: "6-12 years" },
      { title: "CRM Consultant", salary: "14-24 LPA", experience: "2-5 years" }
    ]
  },
  { 
    id: 16, 
    name: "Adobe", 
    category: "Software", 
    logo: companyLogos.Adobe, 
    positions: 160, 
    rating: 4.7, 
    location: "San Jose, USA", 
    founded: 1982, 
    employees: "25,000+", 
    website: "adobe.com",
    description: "Adobe changes the world through digital experiences.",
    benefits: ["Creative culture", "Learning", "Health", "Stock"],
    jobs: [
      { title: "Software Engineer", salary: "22-38 LPA", experience: "2-6 years" },
      { title: "UX Designer", salary: "18-32 LPA", experience: "2-7 years" },
      { title: "Product Manager", salary: "28-48 LPA", experience: "4-9 years" }
    ]
  },
  { 
    id: 17, 
    name: "Dell", 
    category: "Hardware", 
    logo: companyLogos.Dell, 
    positions: 200, 
    rating: 4.3, 
    location: "Round Rock, USA", 
    founded: 1984, 
    employees: "130,000+", 
    website: "dell.com",
    description: "Dell Technologies provides the essential infrastructure for organizations to build their digital future.",
    benefits: ["Flexible work", "Health", "Career growth", "Discounts"],
    jobs: [
      { title: "Hardware Engineer", salary: "14-24 LPA", experience: "2-6 years" },
      { title: "Software Developer", salary: "12-22 LPA", experience: "1-5 years" },
      { title: "Systems Architect", salary: "20-35 LPA", experience: "5-10 years" }
    ]
  },
  { 
    id: 18, 
    name: "HP", 
    category: "Hardware", 
    logo: companyLogos.HP, 
    positions: 190, 
    rating: 4.2, 
    location: "Palo Alto, USA", 
    founded: 1939, 
    employees: "50,000+", 
    website: "hp.com",
    description: "HP Inc. creates technology that makes life better for everyone.",
    benefits: ["Work-life balance", "Learning", "Health", "Discounts"],
    jobs: [
      { title: "Firmware Engineer", salary: "12-22 LPA", experience: "1-5 years" },
      { title: "Software Engineer", salary: "14-25 LPA", experience: "2-6 years" },
      { title: "Product Manager", salary: "18-32 LPA", experience: "4-8 years" }
    ]
  },
  { 
    id: 19, 
    name: "Cisco", 
    category: "Networking", 
    logo: companyLogos.Cisco, 
    positions: 170, 
    rating: 4.4, 
    location: "San Jose, USA", 
    founded: 1984, 
    employees: "80,000+", 
    website: "cisco.com",
    description: "Cisco is the worldwide leader in IT and networking.",
    benefits: ["Great culture", "Learning", "Health", "Stock"],
    jobs: [
      { title: "Network Engineer", salary: "14-26 LPA", experience: "2-6 years" },
      { title: "Security Engineer", salary: "16-30 LPA", experience: "3-7 years" },
      { title: "Software Developer", salary: "15-28 LPA", experience: "2-6 years" }
    ]
  },
  { 
    id: 20, 
    name: "Intel", 
    category: "Semiconductor", 
    logo: companyLogos.Intel, 
    positions: 150, 
    rating: 4.5, 
    location: "Santa Clara, USA", 
    founded: 1968, 
    employees: "120,000+", 
    website: "intel.com",
    description: "Intel is a leader in semiconductor design and manufacturing.",
    benefits: ["Innovation", "Learning", "Health", "Stock"],
    jobs: [
      { title: "Hardware Engineer", salary: "16-28 LPA", experience: "2-7 years" },
      { title: "Firmware Engineer", salary: "14-24 LPA", experience: "2-6 years" },
      { title: "Software Engineer", salary: "15-26 LPA", experience: "2-6 years" }
    ]
  },
  { 
    id: 21, 
    name: "SAP", 
    category: "Enterprise Software", 
    logo: companyLogos.SAP, 
    positions: 140, 
    rating: 4.4, 
    location: "Walldorf, Germany", 
    founded: 1972, 
    employees: "100,000+", 
    website: "sap.com",
    description: "SAP is a market leader in enterprise application software.",
    benefits: ["Global culture", "Learning", "Health", "Pension"],
    jobs: [
      { title: "SAP Consultant", salary: "14-26 LPA", experience: "2-7 years" },
      { title: "ABAP Developer", salary: "12-22 LPA", experience: "1-5 years" },
      { title: "Cloud Engineer", salary: "16-28 LPA", experience: "3-8 years" }
    ]
  },
  { 
    id: 22, 
    name: "VMware", 
    category: "Virtualization", 
    logo: companyLogos.VMware, 
    positions: 120, 
    rating: 4.3, 
    location: "Palo Alto, USA", 
    founded: 1998, 
    employees: "30,000+", 
    website: "vmware.com",
    description: "VMware is a leader in virtualization and cloud infrastructure.",
    benefits: ["Innovation", "Learning", "Health", "Stock"],
    jobs: [
      { title: "Virtualization Engineer", salary: "15-26 LPA", experience: "2-6 years" },
      { title: "Cloud Architect", salary: "22-38 LPA", experience: "5-10 years" },
      { title: "Software Engineer", salary: "14-24 LPA", experience: "2-6 years" }
    ]
  },
  { 
    id: 23, 
    name: "Deloitte", 
    category: "Consulting", 
    logo: companyLogos.Deloitte, 
    positions: 220, 
    rating: 4.5, 
    location: "London, UK", 
    founded: 1845, 
    employees: "330,000+", 
    website: "deloitte.com",
    description: "Deloitte provides audit, consulting, tax, and advisory services.",
    benefits: ["Global exposure", "Learning", "Health", "Pension"],
    jobs: [
      { title: "Consultant", salary: "16-28 LPA", experience: "2-6 years" },
      { title: "Analyst", salary: "10-18 LPA", experience: "0-3 years" },
      { title: "Manager", salary: "25-40 LPA", experience: "6-10 years" }
    ]
  },
  { 
    id: 24, 
    name: "PwC", 
    category: "Consulting", 
    logo: companyLogos.PwC, 
    positions: 200, 
    rating: 4.5, 
    location: "London, UK", 
    founded: 1998, 
    employees: "280,000+", 
    website: "pwc.com",
    description: "PwC is a network of firms delivering assurance, tax, and consulting services.",
    benefits: ["Global network", "Learning", "Health", "Pension"],
    jobs: [
      { title: "Associate", salary: "12-20 LPA", experience: "0-3 years" },
      { title: "Senior Associate", salary: "18-30 LPA", experience: "3-7 years" },
      { title: "Manager", salary: "25-42 LPA", experience: "6-12 years" }
    ]
  },
  { 
    id: 25, 
    name: "EY", 
    category: "Consulting", 
    logo: companyLogos.EY, 
    positions: 190, 
    rating: 4.4, 
    location: "London, UK", 
    founded: 1989, 
    employees: "300,000+", 
    website: "ey.com",
    description: "EY is a global leader in assurance, tax, transaction and advisory services.",
    benefits: ["Global opportunities", "Learning", "Health", "Pension"],
    jobs: [
      { title: "Consultant", salary: "14-24 LPA", experience: "1-4 years" },
      { title: "Senior Consultant", salary: "20-32 LPA", experience: "4-8 years" },
      { title: "Manager", salary: "28-45 LPA", experience: "7-12 years" }
    ]
  },
  { 
    id: 26, 
    name: "KPMG", 
    category: "Consulting", 
    logo: companyLogos.KPMG, 
    positions: 180, 
    rating: 4.4, 
    location: "Amstelveen, Netherlands", 
    founded: 1987, 
    employees: "220,000+", 
    website: "kpmg.com",
    description: "KPMG provides audit, tax, and advisory services.",
    benefits: ["Global reach", "Learning", "Health", "Pension"],
    jobs: [
      { title: "Analyst", salary: "10-18 LPA", experience: "0-3 years" },
      { title: "Consultant", salary: "15-26 LPA", experience: "2-6 years" },
      { title: "Director", salary: "35-60 LPA", experience: "10-15 years" }
    ]
  },
  { 
    id: 27, 
    name: "Netflix", 
    category: "Entertainment", 
    logo: companyLogos.Netflix, 
    positions: 100, 
    rating: 4.8, 
    location: "Los Gatos, USA", 
    founded: 1997, 
    employees: "12,000+", 
    website: "netflix.com",
    description: "Netflix is the world's leading streaming entertainment service.",
    jobs: [
      { title: "Software Engineer", salary: "35-60 LPA", experience: "3-8 years" },
      { title: "Data Scientist", salary: "40-70 LPA", experience: "4-9 years" },
      { title: "Product Manager", salary: "38-65 LPA", experience: "5-10 years" }
    ]
  },
  { 
    id: 28, 
    name: "Spotify", 
    category: "Music Streaming", 
    logo: companyLogos.Spotify, 
    positions: 80, 
    rating: 4.7, 
    location: "Stockholm, Sweden", 
    founded: 2006, 
    employees: "8,000+", 
    website: "spotify.com",
    description: "Spotify is a digital music service that gives you access to millions of songs.",
    jobs: [
      { title: "Backend Engineer", salary: "28-48 LPA", experience: "3-7 years" },
      { title: "Frontend Engineer", salary: "25-42 LPA", experience: "2-6 years" },
      { title: "Data Engineer", salary: "30-50 LPA", experience: "3-8 years" }
    ]
  },
  { 
    id: 29, 
    name: "Uber", 
    category: "Transportation", 
    logo: companyLogos.Uber, 
    positions: 150, 
    rating: 4.5, 
    location: "San Francisco, USA", 
    founded: 2009, 
    employees: "30,000+", 
    website: "uber.com",
    description: "Uber is a technology platform that connects riders with drivers.",
    jobs: [
      { title: "Software Engineer", salary: "30-55 LPA", experience: "2-7 years" },
      { title: "Data Analyst", salary: "18-32 LPA", experience: "1-5 years" },
      { title: "Product Manager", salary: "32-58 LPA", experience: "4-9 years" }
    ]
  },
  { 
    id: 30, 
    name: "Airbnb", 
    category: "Travel", 
    logo: companyLogos.Airbnb, 
    positions: 120, 
    rating: 4.6, 
    location: "San Francisco, USA", 
    founded: 2008, 
    employees: "6,000+", 
    website: "airbnb.com",
    description: "Airbnb is a platform that connects travelers with unique accommodations.",
    jobs: [
      { title: "Software Engineer", salary: "32-58 LPA", experience: "3-8 years" },
      { title: "UX Designer", salary: "25-45 LPA", experience: "2-7 years" },
      { title: "Data Scientist", salary: "35-62 LPA", experience: "4-9 years" }
    ]
  }
];

const jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredCompanies, setFilteredCompanies] = useState(extendedCompaniesData);
  const [hoveredCompany, setHoveredCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [imageErrors, setImageErrors] = useState({});
  const [visibleCompanies, setVisibleCompanies] = useState(12);
  const [isSaved, setIsSaved] = useState(false);
  const [applyStep, setApplyStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Application form state
  const [applicationData, setApplicationData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    currentCompany: '',
    noticePeriod: '',
    expectedSalary: '',
    skills: '',
    resume: null,
    coverLetter: ''
  });

  // Get unique categories
  const categories = ['all', ...new Set(extendedCompaniesData.map(c => c.category))];

  // Filter companies based on search and category
  useEffect(() => {
    const filtered = extendedCompaniesData.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || company.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    setFilteredCompanies(filtered);
  }, [searchTerm, selectedCategory]);

  const handleImageError = (companyName) => {
    setImageErrors(prev => ({ ...prev, [companyName]: true }));
  };

  const handleViewDetails = (company) => {
    setSelectedCompany(company);
    setShowModal(true);
    setIsSaved(false);
  };

  const handleApplyClick = (company, job) => {
    setSelectedCompany(company);
    setSelectedJob(job);
    setShowApplyModal(true);
    setApplyStep(1);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setApplicationData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setApplicationData(prev => ({ ...prev, resume: e.target.files[0] }));
  };

  const handleSubmitApplication = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success(`Application submitted successfully to ${selectedCompany.name}!`, {
      duration: 5000,
      icon: '🎉'
    });
    
    setShowApplyModal(false);
    setApplyStep(1);
    setApplicationData({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      currentCompany: '',
      noticePeriod: '',
      expectedSalary: '',
      skills: '',
      resume: null,
      coverLetter: ''
    });
    setIsSubmitting(false);
  };

  const loadMore = () => {
    setVisibleCompanies(prev => prev + 8);
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const fadeInScale = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // Custom hook for scroll animations
  const AnimatedSection = ({ children, className = "", variants = fadeInUp }) => {
    const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.1,
    });

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  };

  // Stats data
  const stats = [
    { icon: Building2, value: extendedCompaniesData.length, label: "Partner Companies", color: "blue" },
    { icon: Users, value: "5000+", label: "Students Placed", color: "green" },
    { icon: Briefcase, value: "5000+", label: "Job Openings", color: "purple" },
    { icon: Award, value: "95%", label: "Success Rate", color: "orange" }
  ];

  return (
    <div className="min-h-screen bg-[#1E2A3A] pt-24 pb-16 relative overflow-hidden">
      <Toaster position="top-center" />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-400/10 rounded-full"
            style={{
              width: Math.random() * 10 + 2,
              height: Math.random() * 10 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
              scale: [1, Math.random() + 0.5, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Company Details Modal */}
      <AnimatePresence>
        {showModal && selectedCompany && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#2C3E50] rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-700"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header with Company Banner */}
              <div className="relative h-48 bg-gradient-to-r from-blue-600 to-purple-600">
                {/* Company Logo */}
                <div className="absolute -bottom-12 left-8">
                  <div className="w-24 h-24 bg-[#1E2A3A] rounded-2xl p-4 shadow-2xl border-4 border-gray-700">
                    {!imageErrors[selectedCompany.name] ? (
                      <img 
                        src={selectedCompany.logo}
                        alt={selectedCompany.name}
                        className="w-full h-full object-contain"
                        onError={() => handleImageError(selectedCompany.name)}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                        {selectedCompany.name.charAt(0)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/30 rounded-full transition-colors"
                >
                  <X className="h-6 w-6 text-white" />
                </button>

                {/* Company Name */}
                <div className="absolute bottom-4 left-32 text-white">
                  <h2 className="text-3xl font-bold">{selectedCompany.name}</h2>
                  <p className="text-white/80">{selectedCompany.category}</p>
                </div>
              </div>

              {/* Modal Content */}
              <div className="pt-16 p-8">
                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-[#1E2A3A] rounded-lg p-4 text-center border border-gray-700">
                    <Briefcase className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                    <div className="text-xl font-bold text-white">{selectedCompany.positions}+</div>
                    <div className="text-xs text-gray-400">Open Positions</div>
                  </div>
                  <div className="bg-[#1E2A3A] rounded-lg p-4 text-center border border-gray-700">
                    <Users className="h-6 w-6 mx-auto mb-2 text-green-400" />
                    <div className="text-xl font-bold text-white">{selectedCompany.employees}</div>
                    <div className="text-xs text-gray-400">Employees</div>
                  </div>
                  <div className="bg-[#1E2A3A] rounded-lg p-4 text-center border border-gray-700">
                    <Star className="h-6 w-6 mx-auto mb-2 text-yellow-400 fill-current" />
                    <div className="text-xl font-bold text-white">{selectedCompany.rating}</div>
                    <div className="text-xs text-gray-400">Rating</div>
                  </div>
                  <div className="bg-[#1E2A3A] rounded-lg p-4 text-center border border-gray-700">
                    <Calendar className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                    <div className="text-xl font-bold text-white">{selectedCompany.founded}</div>
                    <div className="text-xs text-gray-400">Founded</div>
                  </div>
                </div>

                {/* Company Details */}
                <div className="space-y-6">
                  {/* About Section */}
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">About {selectedCompany.name}</h3>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedCompany.description}
                    </p>
                  </div>

                  {/* Key Information Grid */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center space-x-3 mb-3">
                        <MapPin className="h-5 w-5 text-blue-400" />
                        <h4 className="font-semibold text-white">Location</h4>
                      </div>
                      <p className="text-gray-300">{selectedCompany.location}</p>
                    </div>
                    <div className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center space-x-3 mb-3">
                        <Globe className="h-5 w-5 text-green-400" />
                        <h4 className="font-semibold text-white">Website</h4>
                      </div>
                      <a 
                        href={`https://www.${selectedCompany.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 transition-colors flex items-center"
                      >
                        {selectedCompany.website}
                        <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </div>
                  </div>

                  {/* Benefits Section */}
                  <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg p-6 border border-blue-800/50">
                    <h4 className="font-semibold text-white mb-4 text-lg">Benefits & Perks</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedCompany.benefits?.map((benefit, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-gray-300 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Current Openings */}
                  <div>
                    <h4 className="font-semibold text-white mb-4 text-lg">Current Openings</h4>
                    <div className="space-y-3">
                      {selectedCompany.jobs?.map((job, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.02 }}
                          className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700 flex items-center justify-between"
                        >
                          <div>
                            <h5 className="text-white font-semibold">{job.title}</h5>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-gray-400 flex items-center">
                                <DollarSign className="h-3 w-3 mr-1" />
                                {job.salary}
                              </span>
                              <span className="text-sm text-gray-400 flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {job.experience}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleApplyClick(selectedCompany, job)}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                          >
                            Apply
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-8">
                  <a
                    href={`https://www.${selectedCompany.website}/careers`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all text-center"
                  >
                    View All Jobs
                  </a>
                  <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`px-4 py-3 rounded-lg border transition-all ${
                      isSaved 
                        ? 'bg-blue-600 border-blue-600 text-white' 
                        : 'border-gray-700 text-gray-300 hover:bg-[#3A4A5A]'
                    }`}
                  >
                    <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-white' : ''}`} />
                  </button>
                  <button className="px-4 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-[#3A4A5A] transition-all">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Job Application Modal */}
      <AnimatePresence>
        {showApplyModal && selectedCompany && selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowApplyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#2C3E50] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white sticky top-0">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <Briefcase className="h-8 w-8" />
                    <div>
                      <h3 className="text-2xl font-bold">Apply for {selectedJob.title}</h3>
                      <p className="text-white/80">{selectedCompany.name}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowApplyModal(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="px-6 pt-6">
                <div className="flex items-center justify-between mb-8">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex items-center flex-1">
                      <div className={`relative`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          applyStep >= step 
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                            : 'bg-[#3A4A5A] text-gray-400'
                        }`}>
                          {applyStep > step ? '✓' : step}
                        </div>
                      </div>
                      {step < 3 && (
                        <div className={`flex-1 h-1 mx-2 ${
                          applyStep > step ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-[#3A4A5A]'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between px-2 text-sm text-gray-300 -mt-4 mb-6">
                  <span>Personal Info</span>
                  <span>Professional</span>
                  <span>Review</span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {applyStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Personal Information</h4>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <User className="h-4 w-4 inline mr-1" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={applicationData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Mail className="h-4 w-4 inline mr-1" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={applicationData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <Phone className="h-4 w-4 inline mr-1" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={applicationData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        <FileText className="h-4 w-4 inline mr-1" />
                        Upload Resume *
                      </label>
                      <input
                        type="file"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-blue-600 file:to-purple-600 file:text-white hover:file:opacity-90"
                        required
                      />
                    </div>
                  </motion.div>
                )}

                {applyStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Professional Details</h4>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Years of Experience *
                      </label>
                      <select
                        name="experience"
                        value={applicationData.experience}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                        required
                      >
                        <option value="">Select experience</option>
                        <option value="0-1">Fresher (0-1 years)</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-8">5-8 years</option>
                        <option value="8+">8+ years</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Current Company (Optional)
                      </label>
                      <input
                        type="text"
                        name="currentCompany"
                        value={applicationData.currentCompany}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                        placeholder="Enter your current company"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Notice Period *
                      </label>
                      <select
                        name="noticePeriod"
                        value={applicationData.noticePeriod}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                        required
                      >
                        <option value="">Select notice period</option>
                        <option value="immediate">Immediate</option>
                        <option value="15">15 days</option>
                        <option value="30">30 days</option>
                        <option value="45">45 days</option>
                        <option value="60">60 days</option>
                        <option value="90">90 days</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Expected Salary (LPA) *
                      </label>
                      <input
                        type="text"
                        name="expectedSalary"
                        value={applicationData.expectedSalary}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                        placeholder="e.g., 12-15 LPA"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Key Skills *
                      </label>
                      <textarea
                        name="skills"
                        value={applicationData.skills}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                        placeholder="Enter your key skills (comma separated)"
                        required
                      />
                    </div>
                  </motion.div>
                )}

                {applyStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Review Your Application</h4>

                    {/* Job Summary */}
                    <div className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700">
                      <h5 className="font-semibold text-white mb-2">Position Details</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Company:</span>
                          <span className="text-white">{selectedCompany.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Position:</span>
                          <span className="text-white">{selectedJob.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Salary:</span>
                          <span className="text-green-400">{selectedJob.salary}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Experience:</span>
                          <span className="text-white">{selectedJob.experience}</span>
                        </div>
                      </div>
                    </div>

                    {/* Personal Info Summary */}
                    <div className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700">
                      <h5 className="font-semibold text-white mb-2">Personal Information</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Name:</span>
                          <span className="text-white">{applicationData.fullName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Email:</span>
                          <span className="text-white">{applicationData.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Phone:</span>
                          <span className="text-white">{applicationData.phone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Professional Summary */}
                    <div className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700">
                      <h5 className="font-semibold text-white mb-2">Professional Details</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Experience:</span>
                          <span className="text-white">{applicationData.experience} years</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Current Company:</span>
                          <span className="text-white">{applicationData.currentCompany || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Notice Period:</span>
                          <span className="text-white">{applicationData.noticePeriod} days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Expected Salary:</span>
                          <span className="text-white">{applicationData.expectedSalary}</span>
                        </div>
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-800/50">
                      <p className="text-sm text-blue-300">
                        By submitting this application, you agree to our terms and conditions. 
                        Your information will be shared with the employer for recruitment purposes.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-700 bg-[#1E2A3A] flex justify-between">
                {applyStep > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setApplyStep(prev => prev - 1)}
                    className="px-6 py-3 border border-gray-700 rounded-lg font-semibold text-gray-300 hover:bg-[#3A4A5A] transition-colors"
                  >
                    Previous
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (applyStep < 3) {
                      setApplyStep(prev => prev + 1);
                    } else {
                      handleSubmitApplication();
                    }
                  }}
                  disabled={isSubmitting}
                  className={`px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center ${
                    applyStep === 1 ? 'ml-auto' : ''
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                      Submitting...
                    </>
                  ) : (
                    <>
                      {applyStep === 3 ? 'Submit Application' : 'Continue'}
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rest of the component remains the same... */}
      <div className="container-custom relative z-10">
        {/* Header Section */}
        <AnimatedSection variants={fadeInUp}>
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="inline-block mb-4"
            >
              <div className="relative">
                <Building2 className="h-16 w-16 text-blue-400 mx-auto" />
                <motion.div
                  className="absolute inset-0 border-4 border-blue-400/30 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-4 text-white"
            >
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Partner Companies</span>
            </motion.h1>

            <motion.p 
              className="text-gray-300 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              We have tie-ups with 30+ leading MNC companies for 100% placement assistance
            </motion.p>
          </div>
        </AnimatedSection>

        {/* Stats Cards */}
        <AnimatedSection variants={slideInLeft}>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const colors = {
                blue: "from-blue-600 to-blue-500",
                green: "from-green-600 to-green-500",
                purple: "from-purple-600 to-purple-500",
                orange: "from-orange-600 to-orange-500"
              };
              
              return (
                <motion.div
                  key={index}
                  variants={fadeInScale}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`bg-gradient-to-r ${colors[stat.color]} text-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all cursor-pointer relative overflow-hidden group`}
                >
                  <motion.div
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10"
                    animate={{ scale: [1, 1.5] }}
                    transition={{ duration: 0.3 }}
                  />
                  <Icon className="h-8 w-8 mx-auto mb-3 text-white/90 group-hover:scale-110 transition-transform" />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatedSection>

        {/* Search and Filter Section */}
        <AnimatedSection variants={slideInRight}>
          <motion.div 
            className="bg-[#2C3E50] rounded-2xl shadow-xl p-6 mb-8 border border-gray-700"
            whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
          >
            <div className="grid md:grid-cols-2 gap-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search companies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#1E2A3A] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                />
                {searchTerm && (
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                    onClick={() => setSearchTerm('')}
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                )}
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#1E2A3A] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white appearance-none"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <motion.div 
              className="mt-4 text-sm text-gray-300 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full border border-blue-800">
                Found {filteredCompanies.length} companies
              </span>
              {searchTerm && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-blue-400 bg-[#1E2A3A] px-3 py-1 rounded-full border border-gray-700"
                >
                  Searching: "{searchTerm}"
                </motion.span>
              )}
            </motion.div>
          </motion.div>
        </AnimatedSection>

        {/* Companies Grid */}
        {filteredCompanies.length > 0 ? (
          <>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredCompanies.slice(0, visibleCompanies).map((company, index) => (
                <motion.div
                  key={company.id}
                  variants={fadeInUp}
                  custom={index}
                  whileHover={{ 
                    y: -10,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  onClick={() => handleViewDetails(company)}
                  className="cursor-pointer"
                >
                  <CompanyCard 
                    company={company} 
                    isHovered={hoveredCompany === company.id}
                    logo={company.logo}
                    onImageError={() => handleImageError(company.name)}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Load More Button */}
            {visibleCompanies < filteredCompanies.length && (
              <motion.div 
                className="text-center mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={loadMore}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all inline-flex items-center group"
                >
                  Load More Companies
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </motion.div>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-[#2C3E50] rounded-2xl shadow-lg border border-gray-700"
          >
            <Building2 className="h-20 w-20 mx-auto text-gray-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No companies found</h3>
            <p className="text-gray-300">Try adjusting your search or filter criteria</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Clear Filters
            </motion.button>
          </motion.div>
        )}

        {/* Featured Companies Marquee */}
        <AnimatedSection variants={fadeInUp}>
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center text-white">
              <Sparkles className="h-6 w-6 text-yellow-400 mr-2 animate-pulse" />
              Featured Recruiters
              <Sparkles className="h-6 w-6 text-yellow-400 ml-2 animate-pulse" />
            </h2>
            
            <div className="relative overflow-hidden bg-[#2C3E50] rounded-2xl p-8 border border-gray-700">
              <motion.div
                className="flex space-x-8"
                animate={{
                  x: [0, -2000],
                }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...extendedCompaniesData, ...extendedCompaniesData, ...extendedCompaniesData].map((company, index) => (
                  <div
                    key={`${company.id}-${index}`}
                    className="flex-shrink-0 bg-[#1E2A3A] rounded-xl px-6 py-4 shadow-md hover:shadow-xl transition-all flex items-center space-x-3 border border-gray-700"
                  >
                    {!imageErrors[company.name] ? (
                      <img 
                        src={company.logo}
                        alt={company.name}
                        className="h-8 w-auto object-contain"
                        onError={() => handleImageError(company.name)}
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {company.name.charAt(0)}
                      </div>
                    )}
                    <span className="font-semibold text-white">{company.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        {/* Why Partner With Us */}
        <AnimatedSection variants={fadeInUp}>
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Quality Candidates",
                description: "Well-trained students with industry-ready skills",
                color: "from-blue-600 to-blue-500"
              },
              {
                icon: TrendingUp,
                title: "High Retention Rate",
                description: "95% employee retention in first year",
                color: "from-green-600 to-green-500"
              },
              {
                icon: Star,
                title: "Skill Match",
                description: "Candidates trained as per your requirements",
                color: "from-purple-600 to-purple-500"
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="bg-[#2C3E50] rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-gray-700 group"
                >
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Trust Badge */}
        <AnimatedSection variants={fadeInScale}>
          <motion.div 
            className="mt-16 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-900/50 to-green-800/50 text-green-400 px-6 py-3 rounded-full border border-green-800">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Trusted by 30+ MNCs worldwide • 5000+ Successful Placements</span>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Call to Action */}
        <AnimatedSection variants={fadeInScale}>
          <motion.div 
            className="mt-16 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <a
              href="tel:+919573344275"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-full font-bold text-xl hover:shadow-2xl transition-all group relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <Building2 className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
              Partner With Us
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="mt-4 text-gray-300 flex items-center justify-center">
              <Heart className="h-4 w-4 text-red-500 mr-2" />
              Join our 30+ happy corporate partners
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default jobs;