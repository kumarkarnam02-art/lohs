// src/components/CourseCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Briefcase, ChevronRight, Award } from 'lucide-react';

const CourseCard = ({ course, onEnrollClick }) => {
  return (
    <motion.div
      className="bg-[#2C3E50] rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer group border border-gray-700"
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
            <span className="text-4xl block mb-2">{course.icon}</span>
            <div className="bg-white/20 text-white px-2 py-1 rounded-full text-xs font-bold">
              {course.duration}
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{course.title}</h3>
          <p className="text-white/80 text-sm line-clamp-1">{course.description}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Skills Preview */}
        <div className="flex flex-wrap gap-1 mb-3">
          {course.curriculum.slice(0, 3).map((item, i) => (
            <span key={i} className="px-2 py-1 bg-[#1E2A3A] text-gray-300 rounded text-xs border border-gray-700">
              {item}
            </span>
          ))}
        </div>

        {/* Details */}
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-sm text-gray-300">
            <Clock className="h-4 w-4 mr-2 text-blue-400" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center text-sm text-gray-300">
            <Users className="h-4 w-4 mr-2 text-blue-400" />
            <span>Batch starts soon</span>
          </div>
          <div className="flex items-center text-sm text-gray-300">
            <Briefcase className="h-4 w-4 mr-2 text-blue-400" />
            <span>100% Placement</span>
          </div>
        </div>

        {/* Hiring Partners */}
        <div className="mb-3">
          <p className="text-xs font-medium text-gray-400 mb-1">Hiring Partners:</p>
          <div className="flex flex-wrap gap-1">
            {course.companies.slice(0, 3).map((company, i) => (
              <span key={i} className="text-xs text-gray-300 bg-[#1E2A3A] px-2 py-1 rounded border border-gray-700">
                {company}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="flex items-center text-green-400 text-xs mb-3">
          <Award className="h-3 w-3 mr-1" />
          <span>Free Enrollment • No Payment Required</span>
        </div>

        {/* CTA Button */}
        <button
          onClick={onEnrollClick}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center group"
        >
          Enroll Now
          <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export default CourseCard;