import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Award, 
  Users, 
  Briefcase, 
  Star,
  Sparkles,
  ChevronRight,
  GraduationCap,
  TrendingUp,
  CheckCircle,
  Zap,
  Shield,
  Clock,
  Heart,
  BookOpen
} from 'lucide-react';

// Background images for carousel
const backgroundImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80",
    title: "Professional Training"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=80",
    title: "Expert Mentors"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80",
    title: "Modern Classrooms"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1920&q=80",
    title: "Placement Support"
  }
];

const HeroSection = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const companies = ["Infosys", "Capgemini", "Accenture", "Wipro", "Cognizant", "TCS", "HCL Tech", "Mahindra"];
  
  const rotatingWords = ["Career", "Future", "Success", "Dream Job"];

  // Rotating text effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Background image carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const fadeInScale = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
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

  return (
    <div className="relative bg-gradient-to-br from-blue-900/90 via-blue-800/90 to-purple-900/90 text-white min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBgIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ 
                backgroundImage: `url(${backgroundImages[currentBgIndex].url})`,
              }}
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/80 to-purple-900/80" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Particles - subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/10 rounded-full"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 50 - 25],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Tagline */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="px-6 py-3 bg-yellow-400 text-blue-900 rounded-full font-bold text-lg shadow-lg inline-flex items-center">
              <Sparkles className="h-5 w-5 mr-2" />
              100% Training & Placement Assistance in ALL MNC Companies!
            </span>
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Your Gateway to
            <span className="block mt-2 text-yellow-400">
              Dream Career
              <motion.span
                key={currentWord}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full"
              >
                {rotatingWords[currentWord]}
              </motion.span>
            </span>
          </motion.h1>

          {/* Company Tags */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-2 mb-6"
          >
            {companies.map((company, idx) => (
              <motion.span
                key={idx}
                variants={fadeInScale}
                className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20"
              >
                {company}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link 
              to="/courses" 
              className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors inline-flex items-center"
            >
              Explore Courses
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>

           
          </motion.div>

          {/* Eligibility Badge */}
          <motion.div 
            className="inline-block mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg">
              <p className="text-lg font-bold">2022 to 2026 PASSOUT ALL CANDIDATES ELIGIBLE</p>
              <p className="text-sm opacity-90">Degree | B.Tech | B.Pharmacy | MBA | Any Graduate</p>
            </div>
          </motion.div>

          {/* Placement Categories */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {[
              { name: "Banking", icon: Briefcase },
              { name: "Sales", icon: TrendingUp },
              { name: "Insurance", icon: Shield },
              { name: "Finance", icon: Award }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center"
                >
                  <Icon className="h-5 w-5 mx-auto mb-1 text-yellow-400" />
                  <p className="text-sm font-medium">{item.name}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {backgroundImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBgIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentBgIndex ? 'w-6 bg-yellow-400' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;