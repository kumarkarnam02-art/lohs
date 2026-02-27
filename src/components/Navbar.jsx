import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Building2,
  Briefcase,
  Info,
  Phone,
  Sparkles,
} from "lucide-react";

import logo from "../assets/images/Media 2.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: "Home", path: "/", icon: Home, description: "Go to homepage" },
    { name: "Courses", path: "/courses", icon: BookOpen, description: "Explore our courses" },
    { name: "Companies", path: "/companies", icon: Building2, description: "Our partners" },
    { name: "Jobs", path: "/jobs", icon: Briefcase, description: "Latest openings" },
    { name: "About", path: "/about", icon: Info, description: "Learn about us" },
    { name: "Contact", path: "/contact", icon: Phone, description: "Get in touch" },
  ];

  const isActive = (path) => location.pathname === path;

  // Animation variants
  const logoVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400 }
    }
  };

  const mobileMenuVariants = {
    hidden: { 
      opacity: 0,
      height: 0,
      transition: { duration: 0.3 }
    },
    visible: { 
      opacity: 1,
      height: "auto",
      transition: { 
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.3
      }
    })
  };

  const glowAnimation = {
    scale: [1, 1.2, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
    }
  };

  return (
    <>
      {/* Fixed Navbar */}
      <motion.div 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-[#0B1E3C]/95 backdrop-blur-md shadow-lg" 
            : "bg-[#0B1E3C]"
        } border-b border-blue-800`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        {/* Animated Gradient Border */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <div className="container-custom">
          <div className="flex justify-between items-center py-2 md:py-2">
            {/* Logo - INCREASED SIZE with animations */}
            <motion.div
              variants={logoVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex-shrink-0 -ml-4 md:-ml-2 relative"
            >
              <Link to="/" className="flex items-center whitespace-nowrap">
                {/* Logo Image - INCREASED SIZE */}
                <motion.div
                  whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <img
                    src={logo}
                    alt="LOHS"
                    className="h-12 md:h-16 w-auto object-contain"
                  />
                  {/* Sparkle effect on hover */}
                  <motion.div
                    className="absolute -top-1 -right-1"
                    animate={hoveredItem === "logo" ? { rotate: 360 } : {}}
                  >
                    <Sparkles className="h-3 w-3 text-yellow-400 opacity-0 group-hover:opacity-100" />
                  </motion.div>
                </motion.div>
                
                {/* Text - INCREASED SIZE */}
                <motion.span 
                  className="text-white font-bold text-lg md:text-2xl ml-2 tracking-tight"
                  whileHover={{ color: "#93C5FD" }}
                >
                  LOHS software solutions
                </motion.span>
              </Link>

              {/* Live Badge with Pulse */}
             
            </motion.div>

            {/* Desktop Menu - with animations */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <motion.div
                    key={item.name}
                    custom={index}
                    variants={navItemVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    onHoverStart={() => setHoveredItem(item.name)}
                    onHoverEnd={() => setHoveredItem(null)}
                    className="relative"
                  >
                    <Link
                      to={item.path}
                      className={`relative px-2 lg:px-3 py-2 rounded-lg text-sm flex items-center space-x-1 whitespace-nowrap overflow-hidden group ${
                        active
                          ? "text-white bg-gradient-to-r from-blue-600 to-blue-500 shadow-md"
                          : "text-gray-200 hover:text-white"
                      }`}
                    >
                      {/* Hover background effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-blue-500/20"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: hoveredItem === item.name ? 1 : 0,
                          opacity: hoveredItem === item.name ? 1 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      />

                      <Icon className={`h-4 w-4 transition-transform group-hover:rotate-6 ${
                        active ? "text-white" : "text-blue-400"
                      }`} />
                      <span>{item.name}</span>

                      {/* Active indicator */}
                      {active && (
                        <motion.div
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"
                          layoutId="activeIndicator"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </Link>

                    {/* Tooltip */}
                    <motion.div
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap pointer-events-none z-50"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{
                        opacity: hoveredItem === item.name ? 1 : 0,
                        y: hoveredItem === item.name ? 0 : 10,
                      }}
                    >
                      {item.description}
                    </motion.div>
                  </motion.div>
                );
              })}
              
              {/* Call Button with enhanced animations */}
             
            </div>

            {/* Mobile Menu Button with animation */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-9 h-9 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg shadow-md overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-white"
                animate={{
                  scale: [0, 1.5],
                  opacity: [0.5, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              />
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10"
                  >
                    <X className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10"
                  >
                    <Menu className="h-5 w-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Mobile Menu with animations */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="md:hidden pb-3"
              >
                <motion.div 
                  className="bg-[#0B1E3C] rounded-xl shadow-xl overflow-hidden border border-blue-800/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="p-2 space-y-1">
                    {navItems.map((item, index) => {
                      const Icon = item.icon;
                      const active = isActive(item.path);
                      return (
                        <motion.div
                          key={item.name}
                          custom={index}
                          variants={mobileItemVariants}
                        >
                          <Link
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center space-x-2 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                              active
                                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md"
                                : "text-gray-200 hover:bg-blue-800"
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg ${
                              active ? "bg-white/20" : "bg-blue-900/30"
                            }`}>
                              <Icon className={`h-4 w-4 ${
                                active ? "text-white" : "text-blue-400"
                              }`} />
                            </div>
                            <div className="flex-1">
                              <span className="font-medium text-sm block">{item.name}</span>
                              <span className="text-[10px] opacity-70">{item.description}</span>
                            </div>
                            {active && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-1.5 h-1.5 bg-white rounded-full"
                              />
                            )}
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Mobile Stats */}
                  <motion.div 
                    className="p-3 bg-blue-900/20 border-t border-blue-800/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="bg-blue-900/30 rounded-lg p-2 text-center">
                        <div className="text-white font-bold text-xs">5000+</div>
                        <div className="text-[10px] text-gray-400">Students</div>
                      </div>
                      <div className="bg-blue-900/30 rounded-lg p-2 text-center">
                        <div className="text-white font-bold text-xs">100%</div>
                        <div className="text-[10px] text-gray-400">Placement</div>
                      </div>
                    </div>

                    {/* Mobile Call Button */}
                    
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Bar on Scroll */}
        {scrolled && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "0%" }}
          />
        )}
      </motion.div>

      {/* Simple Spacer - Adjusted for larger logo */}
      <div className="h-[68px] md:h-[84px]" />
    </>
  );
};

export default Navbar;