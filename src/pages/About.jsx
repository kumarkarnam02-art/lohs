import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { 
  Award, 
  Users, 
  Target, 
  Phone, 
  GraduationCap,
  Briefcase,
  Clock,
  Star,
  Heart,
  Shield,
  Zap,
  TrendingUp,
  CheckCircle,
  BookOpen,
  Globe,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Building2,
  Calendar,
  MapPin,
  Mail,
  Quote
} from 'lucide-react';

// Company logos with images
const companyLogos = {
  Infosys: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  TCS: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
  Accenture: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
  Wipro: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
  Cognizant: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Cognizant_logo_2022.svg",
  Capgemini: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Capgemini_Logo.svg",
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
  Intel: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282006-2020%29.svg"
};

// Real team member images (Unsplash URLs)
const teamImages = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80"
];

// Real testimonial images (Unsplash URLs)
const testimonialImages = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1494790108777-3839b9e5a5b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256&q=80"
];

// Journey/Story images
const journeyImages = {
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  team: "https://www.nocturesolutions.com/Content/img/our-team.jpg",
  training: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  placement: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
};

// Team members data with real images
const teamMembers = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Founder & CEO",
    experience: "15+ Years",
    expertise: "Data Science & AI",
    image: teamImages[0],
    color: "from-blue-600 to-blue-500"
  },
  {
    name: "Priya Sharma",
    role: "Head of Training",
    experience: "12+ Years",
    expertise: "Business Intelligence",
    image: teamImages[1],
    color: "from-purple-600 to-purple-500"
  },
  {
    name: "Anand Patel",
    role: "Placement Director",
    experience: "10+ Years",
    expertise: "Corporate Relations",
    image: teamImages[2],
    color: "from-green-600 to-green-500"
  },
  {
    name: "Dr. Sneha Reddy",
    role: "Senior Trainer",
    experience: "8+ Years",
    expertise: "Data Science & SAS",
    image: teamImages[3],
    color: "from-orange-600 to-orange-500"
  },
  {
    name: "Vikram Mehta",
    role: "Cloud Architecture Lead",
    experience: "12+ Years",
    expertise: "Azure & AWS",
    image: teamImages[4],
    color: "from-cyan-600 to-cyan-500"
  },
  {
    name: "Neha Kapoor",
    role: "DevOps Expert",
    experience: "9+ Years",
    expertise: "CI/CD & Automation",
    image: teamImages[5],
    color: "from-teal-600 to-teal-500"
  },
  {
    name: "Arjun Singh",
    role: "Data Science Lead",
    experience: "11+ Years",
    expertise: "Machine Learning",
    image: teamImages[6],
    color: "from-indigo-600 to-indigo-500"
  },
  {
    name: "Priyanka Desai",
    role: "Placement Coordinator",
    experience: "8+ Years",
    expertise: "Corporate Relations",
    image: teamImages[7],
    color: "from-pink-600 to-pink-500"
  }
];

// Partner Companies with images
const partnerCompanies = [
  { name: "Infosys", logo: companyLogos.Infosys, color: "blue" },
  { name: "TCS", logo: companyLogos.TCS, color: "indigo" },
  { name: "Accenture", logo: companyLogos.Accenture, color: "purple" },
  { name: "Wipro", logo: companyLogos.Wipro, color: "red" },
  { name: "Cognizant", logo: companyLogos.Cognizant, color: "teal" },
  { name: "Capgemini", logo: companyLogos.Capgemini, color: "green" },
  { name: "HCL Tech", logo: companyLogos["HCL Tech"], color: "orange" },
  { name: "Mahindra", logo: companyLogos.Mahindra, color: "yellow" },
  { name: "Microsoft", logo: companyLogos.Microsoft, color: "blue" },
  { name: "Google", logo: companyLogos.Google, color: "red" },
  { name: "Amazon", logo: companyLogos.Amazon, color: "orange" },
  { name: "Meta", logo: companyLogos.Meta, color: "blue" },
  { name: "IBM", logo: companyLogos.IBM, color: "blue" },
  { name: "Oracle", logo: companyLogos.Oracle, color: "red" },
  { name: "Salesforce", logo: companyLogos.Salesforce, color: "blue" },
  { name: "Adobe", logo: companyLogos.Adobe, color: "red" }
];

// Milestones
const milestones = [
  { year: "2026", title: "Founded", description: "Started with a vision to transform careers", details: "LOHS Software Solutions was founded by Dr. Rajesh Kumar with a mission to bridge the gap between academic learning and industry requirements. The company started with just 5 employees and a small office in Bangalore." },
  { year: "2026", title: "500+ Students", description: "Reached 500+ successful placements", details: "Within the first year, we trained over 500 students and achieved a 95% placement rate. Our first major partnership was with Infosys, which hired 50 of our students." },
  { year: "2026", title: "20+ Partners", description: "Expanded to 20+ MNC partnerships", details: "We expanded our network to include 20+ MNC partners including TCS, Accenture, and Wipro. Our curriculum was redesigned based on industry feedback." },
  { year: "2026", title: "1000+ Students", description: "Trained 1000+ professionals", details: "Crossed the 1000 student milestone with students from 15 different states. Launched our online learning platform and AI-powered course recommendation system." },
  { year: "2026", title: "50+ Partners", description: "50+ hiring partners & growing", details: "Reached 50+ corporate partners including global tech giants like Microsoft, Google, and Amazon. Opened our second office in Hyderabad." },
  { year: "2026", title: "5000+ Alumni", description: "Strong alumni network worldwide", details: "Celebrated 5000+ successful alumni working in top MNCs across 10 countries. Launched our alumni mentorship program and AI Avatar Classes initiative." }
];

// Testimonials with real images
const testimonials = [
  {
    name: "Rahul Verma",
    role: "Data Scientist at Infosys",
    image: testimonialImages[0],
    quote: "The training at LOHS was exceptional. The instructors are industry experts who provided real-world insights. The hands-on projects and mentorship helped me crack interviews at top companies.",
    rating: 5
  },
  {
    name: "Neha Gupta",
    role: "BI Developer at Accenture",
    image: testimonialImages[1],
    quote: "Thanks to LOHS, I got placed in my dream company. The placement support and mock interviews were extremely helpful. The curriculum is perfectly aligned with industry needs.",
    rating: 5
  },
  {
    name: "Arun Kumar",
    role: "SAS Programmer at Cognizant",
    image: testimonialImages[2],
    quote: "The curriculum is perfectly aligned with industry requirements. I was job-ready from day one. The trainers are very supportive and provide individual attention to each student.",
    rating: 5
  },
  {
    name: "Karanam Kumar",
    role: "Flutter Developer at Google",
    image: testimonialImages[3],
    quote: "The AI-powered learning path helped me master Flutter development in just 3 months. Now I'm working at Google! The avatar-based learning is truly revolutionary.",
    rating: 5
  },
  {
    name: "Priya Singh",
    role: "Cloud Engineer at AWS",
    image: testimonialImages[4],
    quote: "The Azure and AWS certification courses are top-notch. The hands-on projects prepared me for real-world challenges. I got multiple offers after completing the course.",
    rating: 5
  },
  {
    name: "Suresh Patel",
    role: "DevOps Lead at Microsoft",
    image: testimonialImages[5],
    quote: "The DevOps engineering course was comprehensive and industry-relevant. I got promoted within 6 months of completing it. Highly recommended for working professionals.",
    rating: 5
  }
];

const About = () => {
  const [showFullJourney, setShowFullJourney] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const [imageErrors, setImageErrors] = useState({});
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const handleImageError = (companyName) => {
    setImageErrors(prev => ({ ...prev, [companyName]: true }));
  };

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const fadeInScale = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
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

  return (
    <div className="min-h-screen bg-[#1E2A3A] pt-24 pb-16 overflow-hidden">
      {/* Milestone Details Modal */}
      <AnimatePresence>
        {selectedMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMilestone(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#2C3E50] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-purple-800/50"
              onClick={e => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-8 w-8" />
                    <div>
                      <h3 className="text-2xl font-bold">{selectedMilestone.title}</h3>
                      <p className="text-white/80">{selectedMilestone.year}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedMilestone(null)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <p className="text-lg text-gray-300 mb-4">{selectedMilestone.details}</p>
                <div className="bg-[#1E2A3A] rounded-lg p-4 border border-gray-700">
                  <h4 className="font-semibold text-white mb-2">Key Achievements:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Milestone achieved in {selectedMilestone.year}
                    </li>
                    <li className="flex items-center text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Part of our growth journey
                    </li>
                    <li className="flex items-center text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                      Contributed to 5000+ success stories
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-700 to-purple-700 text-white py-32 overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Floating elements */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full opacity-10"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 50 - 25, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <GraduationCap className="h-20 w-20 mx-auto text-yellow-300" />
              <motion.div
                className="absolute inset-0 border-4 border-yellow-300/30 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-400">
              LOHS Software Solutions
            </span>
          </motion.h1>

          <motion.p 
            className="text-2xl max-w-3xl mx-auto text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            100% Training & Placement in ALL MNC Companies
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-white border border-white/20">
              🎓 5000+ Students
            </span>
            <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-white border border-white/20">
              🏢 50+ Partners
            </span>
            <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-white border border-white/20">
              ⭐ 4.9 Rating
            </span>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1E2A3A]">
        <div className="container-custom">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: Award, value: "100%", label: "Placement Record", color: "blue" },
              { icon: Users, value: "50+", label: "MNC Partners", color: "green" },
              { icon: Target, value: "11+", label: "Courses", color: "purple" },
              { icon: Phone, value: "24/7", label: "Support", color: "orange" }
            ].map((stat, index) => {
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
                  className={`bg-gradient-to-r ${colors[stat.color]} text-white rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all cursor-pointer`}
                >
                  <Icon className="h-8 w-8 mx-auto mb-3 text-white/90" />
                  <motion.div 
                    className="text-3xl font-bold mb-1"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 100 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Our Story Section with Real Images */}
      <section className="py-16 bg-[#2C3E50]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection variants={slideInLeft}>
              <h2 className="text-4xl font-bold mb-6 text-white">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Journey</span>
              </h2>
              
              <p className="text-lg text-gray-300 mb-6">
                Founded in 2026, LOHS Career Platform has been at the forefront of bridging the gap between academic learning and industry requirements. We started with a simple mission: to ensure every student gets an equal opportunity to build a successful career in top MNCs.
              </p>

              <AnimatePresence>
                {showFullJourney && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-lg text-gray-300 mb-6">
                      Our journey began in a small office in Bangalore with just 5 employees and a vision to transform career development. Within months, we partnered with Infosys and placed our first batch of 50 students. This success led to partnerships with TCS, Accenture, and Wipro.
                    </p>
                    <p className="text-lg text-gray-300 mb-6">
                      By 2026, we had trained over 1000 students and expanded to 20+ corporate partners. We launched our online learning platform and introduced AI-powered course recommendations, making learning more personalized and effective.
                    </p>
                    <p className="text-lg text-gray-300 mb-6">
                      Today, with 5000+ successful alumni working in top MNCs across 10 countries, we continue to innovate. Our latest initiative, AI Avatar Classes, promises to revolutionize online learning with personalized avatar instructors.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((_, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 border-2 border-[#2C3E50] flex items-center justify-center text-white font-bold">
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-gray-300">
                  <span className="font-bold text-blue-400">5000+</span> successful alumni
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFullJourney(!showFullJourney)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <span>{showFullJourney ? 'Read Less' : 'Read More Stories'}</span>
                <ChevronRight className={`h-5 w-5 transition-transform ${showFullJourney ? 'rotate-90' : ''}`} />
              </motion.button>
            </AnimatedSection>

            <AnimatedSection variants={slideInRight}>
              <div className="relative">
                {/* Image Collage */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img 
                      src={journeyImages.office}
                      alt="Our Office"
                      className="rounded-2xl w-full h-48 object-cover border-2 border-blue-500/30"
                    />
                    <img 
                      src={journeyImages.team}
                      alt="Our Team"
                      className="rounded-2xl w-full h-48 object-cover border-2 border-purple-500/30"
                    />
                  </div>
                  <div className="space-y-4">
                    <img 
                      src={journeyImages.training}
                      alt="Training Session"
                      className="rounded-2xl w-full h-48 object-cover border-2 border-green-500/30"
                    />
                    <img 
                      src={journeyImages.placement}
                      alt="Placement Drive"
                      className="rounded-2xl w-full h-48 object-cover border-2 border-yellow-500/30"
                    />
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-bold shadow-lg cursor-pointer"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  ⭐ 4.9 Rating
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 bg-green-600 text-white px-4 py-2 rounded-full font-bold shadow-lg cursor-pointer"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                >
                  🎓 5000+ Alumni
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-[#1E2A3A]">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection variants={fadeInUp}>
              <div className="bg-[#2C3E50] rounded-2xl p-8 h-full border border-gray-700">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Our Mission</h3>
                <p className="text-gray-300 text-lg">
                  To bridge the gap between academic learning and industry requirements by providing 
                  quality training in high-demand technologies and ensuring 100% placement assistance 
                  in top MNCs.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Industry-aligned curriculum",
                    "Expert trainers with 10+ years experience",
                    "Real-time projects",
                    "Mock interviews & resume building"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 text-gray-300">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection variants={fadeInUp}>
              <div className="bg-[#2C3E50] rounded-2xl p-8 h-full border border-gray-700">
                <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Our Vision</h3>
                <p className="text-gray-300 text-lg">
                  To become India's most trusted career development platform, creating industry-ready 
                  professionals and connecting them with dream jobs across the globe.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Global recognition",
                    "1000+ corporate partners",
                    "International placements",
                    "Research & innovation hub"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 text-gray-300">
                      <Zap className="h-5 w-5 text-purple-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Milestones Timeline with Clickable Cards */}
      <section className="py-16 bg-[#2C3E50]">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Milestones</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              The journey of excellence and growth over the years (Click on any milestone to learn more)
            </p>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className="w-1/2"></div>
                  <div className="relative z-10 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold cursor-pointer"
                    onClick={() => setSelectedMilestone(milestone)}
                  >
                    {index + 1}
                  </div>
                  <div className="w-1/2 p-6">
                    <motion.div
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-[#1E2A3A] rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-700 cursor-pointer"
                      onClick={() => setSelectedMilestone(milestone)}
                    >
                      <span className="text-blue-400 font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-bold mb-2 text-white">{milestone.title}</h3>
                      <p className="text-gray-300">{milestone.description}</p>
                      <div className="mt-4 text-blue-400 text-sm font-semibold flex items-center">
                        Click to read more
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section with Real Images */}
      <section className="py-16 bg-[#1E2A3A]">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">
              Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Expert Team</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Industry experts with years of experience dedicated to your success
            </p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-[#2C3E50] rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all group border border-gray-700"
              >
                <div className={`relative mb-4 inline-block`}>
                  <div className={`w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-r ${member.color} p-0.5`}>
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${member.name.replace(' ', '+')}&background=3B82F6&color=fff&size=128`;
                      }}
                    />
                  </div>
                  <motion.div
                    className="absolute -bottom-2 -right-2 bg-green-600 text-white p-1 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Shield className="h-4 w-4" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold mb-1 text-white">{member.name}</h3>
                <p className="text-blue-400 font-semibold mb-2">{member.role}</p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-300 mb-3">
                  <Clock className="h-4 w-4" />
                  <span>{member.experience}</span>
                </div>
                <p className="text-sm text-gray-400">{member.expertise}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partner Companies with Images */}
      <section className="py-16 bg-[#2C3E50]">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Partners</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Trusted by 20+ leading MNCs for talent acquisition
            </p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {partnerCompanies.map((company, index) => (
              <motion.a
                key={index}
                href={`https://www.${company.name.toLowerCase().replace(' ', '')}.com`}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeInScale}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-[#1E2A3A] rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all border border-gray-700 group"
              >
                <div className="h-16 flex items-center justify-center mb-2">
                  {!imageErrors[company.name] ? (
                    <img 
                      src={company.logo}
                      alt={company.name}
                      className="max-h-full max-w-full object-contain filter group-hover:brightness-110 transition-all"
                      onError={() => handleImageError(company.name)}
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {company.name.charAt(0)}
                    </div>
                  )}
                </div>
                <h3 className="font-medium text-sm text-white group-hover:text-blue-400 transition-colors">
                  {company.name}
                </h3>
              </motion.a>
            ))}
          </motion.div>

          {/* Marquee effect for more companies */}
          <div className="mt-8 relative overflow-hidden">
            <motion.div
              className="flex space-x-8"
              animate={{
                x: [0, -1500],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...partnerCompanies, ...partnerCompanies, ...partnerCompanies].map((company, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 bg-[#1E2A3A]/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-gray-700 flex items-center space-x-2"
                >
                  {!imageErrors[company.name] ? (
                    <img 
                      src={company.logo}
                      alt={company.name}
                      className="h-4 w-auto object-contain"
                    />
                  ) : (
                    <span className="text-white text-xs font-bold">{company.name.charAt(0)}</span>
                  )}
                  <span className="text-sm font-medium text-gray-300">{company.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials with Real Images - Carousel Style */}
      <section className="py-16 bg-[#1E2A3A]">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">
              What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Students Say</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Real stories from our successful alumni
            </p>
          </AnimatedSection>

          {/* Testimonials Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonialIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-[#2C3E50] rounded-2xl p-8 shadow-2xl border border-gray-700"
              >
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Student Image */}
                  <div className="relative flex-shrink-0">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500">
                      <img 
                        src={testimonials[currentTestimonialIndex].image}
                        alt={testimonials[currentTestimonialIndex].name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${testimonials[currentTestimonialIndex].name.replace(' ', '+')}&background=3B82F6&color=fff&size=128`;
                        }}
                      />
                    </div>
                    <Quote className="absolute -top-2 -right-2 h-8 w-8 text-blue-400 opacity-50" />
                  </div>

                  {/* Testimonial Content */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-center md:justify-start mb-3">
                      {[...Array(testimonials[currentTestimonialIndex].rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-lg text-gray-300 italic mb-4">
                      "{testimonials[currentTestimonialIndex].quote}"
                    </p>
                    <h4 className="text-xl font-bold text-white">{testimonials[currentTestimonialIndex].name}</h4>
                    <p className="text-blue-400 font-medium">{testimonials[currentTestimonialIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-[#2C3E50] rounded-full p-3 shadow-lg hover:shadow-xl transition-all border border-gray-700 group"
            >
              <ChevronLeft className="h-6 w-6 text-gray-400 group-hover:text-blue-400" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-[#2C3E50] rounded-full p-3 shadow-lg hover:shadow-xl transition-all border border-gray-700 group"
            >
              <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-blue-400" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonialIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentTestimonialIndex
                      ? 'w-8 bg-gradient-to-r from-blue-600 to-purple-600'
                      : 'w-2 bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-purple-700 text-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">What We Offer</h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Comprehensive career development programs
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection variants={slideInLeft}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <BookOpen className="mr-3 h-6 w-6" />
                  Courses & Training
                </h3>
                <ul className="space-y-4">
                  {[
                    "Data Science with Python & R",
                    "Power BI + SQL + DAX",
                    "Tableau + SQL",
                    "Big Data (Hadoop)",
                    "Clinical SAS Programming",
                    "Credit Risk Modeling",
                    "DevOps & Cloud Computing",
                    "ServiceNow Developer",
                    "Microsoft Azure Engineer"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection variants={slideInRight}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Briefcase className="mr-3 h-6 w-6" />
                  Placement Support
                </h3>
                <ul className="space-y-4">
                  {[
                    "Banking Placements",
                    "Sales Placements",
                    "Insurance Placements",
                    "Finance Placements",
                    "Mock Interviews",
                    "Resume Building",
                    "LinkedIn Profile Optimization",
                    "GitHub Portfolio Development"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <TrendingUp className="h-5 w-5 text-green-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection className="mt-8 text-center">
            <div className="bg-yellow-400 text-gray-900 rounded-2xl p-6">
              <p className="text-xl font-bold mb-2">Eligibility Criteria</p>
              <p className="text-lg">2022 to 2026 Passout Candidates | Degree | B.Tech | B.Pharmacy | MBA | Any Graduate</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#1E2A3A]">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-gradient-to-r from-blue-700 to-purple-700 text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Animated rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-white opacity-5 rounded-full"
                style={{
                  width: 100 + i * 100,
                  height: 100 + i * 100,
                  left: "50%",
                  top: "50%",
                  x: "-50%",
                  y: "-50%",
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.05, 0.1, 0.05],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            <Heart className="h-16 w-16 mx-auto mb-4 text-yellow-300" />
            
            <h2 className="text-3xl font-bold mb-4 text-white">
              Start Your Journey Today!
            </h2>
            
            <p className="text-lg mb-6 text-white/80">
              Join 5000+ successful alumni who transformed their careers with us
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+919573344275"
                className="inline-flex items-center bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-bold text-xl hover:bg-yellow-300 transition-all group"
              >
                <Phone className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                +91 95733 44275
              </a>
              
              <Link
                to="/contact"
                className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-bold text-xl hover:bg-white/20 transition-all group"
              >
                <Mail className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                Contact Us
              </Link>
            </div>
            
            <p className="mt-4 text-sm text-white/60">
              Free career counseling • Limited seats available
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;