// src/components/CompanyCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Users, ChevronRight, Star, Award } from 'lucide-react';

const CompanyCard = ({ company, isHovered, logo, onImageError }) => {
  const [imageError, setImageError] = React.useState(false);

  const handleImageError = () => {
    setImageError(true);
    if (onImageError) onImageError();
  };

  return (
    <motion.div
      className="bg-[#1E2A3A] rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer group border border-gray-800"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10"
          animate={{ scale: [1, 1.5] }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            {/* Company Logo with background */}
            <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl p-2 flex items-center justify-center border border-white/20">
              {!imageError ? (
                <img 
                  src={logo}
                  alt={company.name}
                  className="w-full h-full object-contain"
                  onError={handleImageError}
                />
              ) : (
                <span className="text-white font-bold text-xl">
                  {company.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-bold">
              Hiring
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mt-2 mb-1">{company.name}</h3>
          <p className="text-white/80 text-sm">{company.category}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Stats */}
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-sm text-gray-300">
            <MapPin className="h-4 w-4 mr-2 text-blue-400" />
            <span>{company.location || 'Pan India'}</span>
          </div>
          <div className="flex items-center text-sm text-gray-300">
            <Briefcase className="h-4 w-4 mr-2 text-blue-400" />
            <span>{company.positions || 'Multiple'} Openings</span>
          </div>
          <div className="flex items-center text-sm text-gray-300">
            <Users className="h-4 w-4 mr-2 text-blue-400" />
            <span>50+ Positions</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`h-4 w-4 ${i < Math.floor(company.rating || 4) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
            />
          ))}
          <span className="text-xs text-gray-400 ml-2">{company.rating || 4.0} rating</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium border border-blue-800/50">
            {company.category}
          </span>
          <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-medium border border-emerald-800/50">
            MNC
          </span>
        </div>

        {/* View Details Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:shadow-lg transition-all flex items-center justify-center group"
        >
          View Details
          <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Hover Effect - Quick Info */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={isHovered ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
          className="mt-2 text-xs text-center text-gray-400 overflow-hidden"
        >
          <div className="pt-2 border-t border-gray-800">
            <span className="flex items-center justify-center">
              <Award className="h-3 w-3 mr-1 text-yellow-400" />
              Premium partner • 50+ students placed
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CompanyCard;