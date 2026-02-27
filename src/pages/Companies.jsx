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
  X
} from 'lucide-react';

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
  PwC: "https://upload.wikimedia.org/wikipedia/commons/6/6a/PricewaterhouseCoopers_Logo.svg"
};

// Extended companies data with 20+ entries
const extendedCompaniesData = [
  // Indian IT Companies
  { id: 1, name: "Infosys", category: "IT Services", logo: companyLogos.Infosys, positions: 250, rating: 4.5, location: "Bangalore, India" },
  { id: 2, name: "Capgemini", category: "IT Consulting", logo: companyLogos.Capgemini, positions: 200, rating: 4.3, location: "Paris, France" },
  { id: 3, name: "Accenture", category: "Professional Services", logo: companyLogos.Accenture, positions: 300, rating: 4.6, location: "Dublin, Ireland" },
  { id: 4, name: "Wipro", category: "IT Services", logo: companyLogos.Wipro, positions: 220, rating: 4.4, location: "Bangalore, India" },
  { id: 5, name: "Cognizant", category: "IT Services", logo: companyLogos.Cognizant, positions: 240, rating: 4.4, location: "Teaneck, USA" },
  { id: 6, name: "TCS", category: "IT Services", logo: companyLogos.TCS, positions: 280, rating: 4.5, location: "Mumbai, India" },
  { id: 7, name: "HCL Tech", category: "IT Services", logo: companyLogos["HCL Tech"], positions: 200, rating: 4.3, location: "Noida, India" },
  { id: 8, name: "Mahindra", category: "Technology", logo: companyLogos.Mahindra, positions: 180, rating: 4.2, location: "Mumbai, India" },
  
  // Global Tech Giants
  { id: 9, name: "Microsoft", category: "Technology", logo: companyLogos.Microsoft, positions: 400, rating: 4.8, location: "Redmond, USA" },
  { id: 10, name: "Google", category: "Technology", logo: companyLogos.Google, positions: 350, rating: 4.9, location: "Mountain View, USA" },
  { id: 11, name: "Amazon", category: "E-commerce", logo: companyLogos.Amazon, positions: 500, rating: 4.7, location: "Seattle, USA" },
  { id: 12, name: "Meta", category: "Social Media", logo: companyLogos.Meta, positions: 200, rating: 4.5, location: "Menlo Park, USA" },
  { id: 13, name: "IBM", category: "IT Services", logo: companyLogos.IBM, positions: 280, rating: 4.4, location: "Armonk, USA" },
  { id: 14, name: "Oracle", category: "Database", logo: companyLogos.Oracle, positions: 220, rating: 4.5, location: "Austin, USA" },
  { id: 15, name: "Salesforce", category: "CRM", logo: companyLogos.Salesforce, positions: 180, rating: 4.6, location: "San Francisco, USA" },
  { id: 16, name: "Adobe", category: "Software", logo: companyLogos.Adobe, positions: 160, rating: 4.7, location: "San Jose, USA" },
  { id: 17, name: "Dell", category: "Hardware", logo: companyLogos.Dell, positions: 200, rating: 4.3, location: "Round Rock, USA" },
  { id: 18, name: "HP", category: "Hardware", logo: companyLogos.HP, positions: 190, rating: 4.2, location: "Palo Alto, USA" },
  { id: 19, name: "Cisco", category: "Networking", logo: companyLogos.Cisco, positions: 170, rating: 4.4, location: "San Jose, USA" },
  { id: 20, name: "Intel", category: "Semiconductor", logo: companyLogos.Intel, positions: 150, rating: 4.5, location: "Santa Clara, USA" },
  { id: 21, name: "SAP", category: "Enterprise Software", logo: companyLogos.SAP, positions: 140, rating: 4.4, location: "Walldorf, Germany" },
  { id: 22, name: "VMware", category: "Virtualization", logo: companyLogos.VMware, positions: 120, rating: 4.3, location: "Palo Alto, USA" },
  { id: 23, name: "Deloitte", category: "Consulting", logo: companyLogos.Deloitte, positions: 220, rating: 4.5, location: "London, UK" },
  { id: 24, name: "PwC", category: "Consulting", logo: companyLogos.PwC, positions: 200, rating: 4.5, location: "London, UK" }
];

const Companies = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredCompanies, setFilteredCompanies] = useState(extendedCompaniesData);
  const [hoveredCompany, setHoveredCompany] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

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

  // Stats data
  const stats = [
    { icon: Building2, value: extendedCompaniesData.length, label: "Partner Companies", color: "blue" },
    { icon: Users, value: "5000+", label: "Students Placed", color: "green" },
    { icon: Briefcase, value: "5000+", label: "Job Openings", color: "purple" },
    { icon: Award, value: "95%", label: "Success Rate", color: "orange" }
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] pt-24 pb-16 relative overflow-hidden">
      {/* Animated Background - Enhanced with more depth */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"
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
          className="absolute bottom-20 right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"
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
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-500/10 rounded-full"
            style={{
              width: Math.random() * 8 + 2,
              height: Math.random() * 8 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
              scale: [1, Math.random() + 0.5, 1],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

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
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-30" />
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full">
                  <Building2 className="h-12 w-12 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-4"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Our Partner Companies
              </span>
            </motion.h1>

            <motion.p 
              className="text-gray-400 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              We have tie-ups with 24+ leading MNC companies for 100% placement assistance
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
                green: "from-emerald-600 to-emerald-500",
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
            className="bg-[#1E2A3A]/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-12 border border-gray-800"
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
                  className="w-full pl-10 pr-4 py-3 bg-[#0B1120] border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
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
                  className="w-full pl-10 pr-4 py-3 bg-[#0B1120] border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white appearance-none"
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
              <span className="bg-blue-900/30 text-blue-300 px-3 py-1 rounded-full border border-blue-800">
                Found <span className="font-semibold">{filteredCompanies.length}</span> companies
              </span>
              {searchTerm && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-blue-400 bg-[#0B1120] px-3 py-1 rounded-full border border-gray-800"
                >
                  Searching: "{searchTerm}"
                </motion.span>
              )}
            </motion.div>
          </motion.div>
        </AnimatedSection>

        {/* Companies Grid */}
        {filteredCompanies.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                variants={fadeInUp}
                custom={index}
                onHoverStart={() => setHoveredCompany(company.id)}
                onHoverEnd={() => setHoveredCompany(null)}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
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
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-[#1E2A3A]/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-800"
          >
            <Building2 className="h-20 w-20 mx-auto text-gray-600 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No companies found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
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
            <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mr-2">
                Featured Recruiters
              </span>
              <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
            </h2>
            
            <div className="relative overflow-hidden bg-[#1E2A3A]/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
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
                    className="flex-shrink-0 bg-[#2C3E50] rounded-xl px-6 py-4 shadow-md flex items-center space-x-3 border border-gray-700"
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

        {/* Placement Guarantee with Animation */}
        <AnimatedSection variants={fadeInScale}>
          <motion.div 
            className="mt-16 relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white text-center relative">
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-white opacity-5"
                animate={{
                  scale: [1, 1.5, 1],
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              
              {/* Floating stars */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-yellow-300 opacity-30"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                  }}
                >
                  <Star className="h-6 w-6" />
                </motion.div>
              ))}

              <div className="relative z-10">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-300" />
                </motion.div>

                <motion.h3 
                  className="text-3xl font-bold mb-4"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⭐ 100% Training & Placement
                </motion.h3>

                <p className="text-xl mb-4 text-white/90">in ALL MNC Companies!</p>

                <motion.div
                  className="flex flex-wrap justify-center gap-3"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {['Infosys', 'TCS', 'Accenture', 'Wipro'].map((company, i) => (
                    <motion.span
                      key={i}
                      variants={fadeInScale}
                      className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold"
                    >
                      {company}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Why Partner With Us */}
        <AnimatedSection variants={fadeInUp}>
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Quality Candidates",
                description: "Well-trained students with industry-ready skills",
                gradient: "from-blue-600 to-indigo-600"
              },
              {
                icon: TrendingUp,
                title: "High Retention Rate",
                description: "95% employee retention in first year",
                gradient: "from-emerald-600 to-teal-600"
              },
              {
                icon: Star,
                title: "Skill Match",
                description: "Candidates trained as per your requirements",
                gradient: "from-purple-600 to-pink-600"
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="bg-[#1E2A3A]/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-gray-800 group"
                >
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${item.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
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
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-900/30 to-teal-900/30 text-emerald-400 px-6 py-3 rounded-full border border-emerald-800/50 backdrop-blur-sm">
              <Award className="h-5 w-5" />
              <span className="font-medium">Trusted by 24+ MNCs worldwide • 5000+ Successful Placements</span>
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
            <p className="mt-4 text-gray-400 flex items-center justify-center">
              Join our 24+ happy corporate partners
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Companies;