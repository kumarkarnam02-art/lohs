import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Clock, 
  Building2,
  Calendar,
  Star,
  ChevronRight,
  Send,
  X
} from 'lucide-react';

const JobCard = ({ job, isSaved, onViewDetails }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  const getCategoryColor = (category) => {
    switch(category) {
      case 'Banking': return 'bg-blue-900/50 text-blue-300 border-blue-800';
      case 'Sales': return 'bg-green-900/50 text-green-300 border-green-800';
      case 'Insurance': return 'bg-purple-900/50 text-purple-300 border-purple-800';
      case 'Finance': return 'bg-yellow-900/50 text-yellow-300 border-yellow-800';
      default: return 'bg-gray-700 text-gray-300 border-gray-600';
    }
  };

  const getSalaryRange = (salary) => {
    const numbers = salary.match(/\d+/g);
    if (numbers && numbers.length >= 2) {
      return { min: numbers[0], max: numbers[1] };
    }
    return { min: '5', max: '10' };
  };

  const salary = getSalaryRange(job.salary);

  return (
    <>
      <motion.div
        className="bg-[#2C3E50] rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer border border-gray-700"
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-white opacity-0 hover:opacity-10"
            animate={{ scale: [1, 1.5] }}
            transition={{ duration: 0.3 }}
          />
          
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Building2 className="h-4 w-4 text-white/80" />
                <h3 className="text-white font-semibold">{job.company}</h3>
              </div>
              <h4 className="text-white text-xl font-bold mb-1">{job.title}</h4>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(job.category)}`}>
                {job.category}
              </span>
            </div>
            
            {/* Company Initial */}
            <motion.div
              className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-2xl text-white font-bold">
                {job.company.charAt(0)}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Key Details */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-center text-gray-300">
              <MapPin className="h-4 w-4 mr-2 text-blue-400" />
              <span className="text-sm">{job.location}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <DollarSign className="h-4 w-4 mr-2 text-green-400" />
              <span className="text-sm font-semibold text-green-400">{job.salary}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Briefcase className="h-4 w-4 mr-2 text-purple-400" />
              <span className="text-sm">{job.type}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Clock className="h-4 w-4 mr-2 text-orange-400" />
              <span className="text-sm">{job.posted}</span>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-400 mb-2">REQUIRED SKILLS</p>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1 bg-[#1E2A3A] text-gray-300 rounded-full text-xs font-medium border border-gray-700"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Salary Range Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>₹{salary.min} LPA</span>
              <span>₹{salary.max} LPA</span>
            </div>
            <div className="w-full h-2 bg-[#1E2A3A] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
                initial={{ width: 0 }}
                animate={{ width: `${(parseInt(salary.min) / parseInt(salary.max)) * 100}%` }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowApplyModal(true)}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center group"
            >
              Quick Apply
              <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowDetails(!showDetails)}
              className="w-12 h-12 border border-gray-700 text-blue-400 rounded-lg hover:bg-[#1E2A3A] transition-colors flex items-center justify-center"
            >
              <ChevronRight className={`h-5 w-5 transition-transform ${showDetails ? 'rotate-90' : ''}`} />
            </motion.button>
          </div>

          {/* Additional Details (Expandable) */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-gray-700 overflow-hidden"
              >
                <div className="space-y-3">
                  <div>
                    <h5 className="font-semibold text-sm mb-2 text-white">Job Description:</h5>
                    <p className="text-sm text-gray-300">
                      We are looking for a skilled {job.title} to join our team at {job.company}. 
                      The ideal candidate should have strong expertise in {job.skills.join(', ')}.
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      Posted: {job.posted}
                    </div>
                    <div className="flex items-center text-yellow-400">
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4" />
                      <span className="ml-1 text-gray-300">4.0</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onViewDetails && onViewDetails()}
                    className="w-full text-blue-400 text-sm font-semibold hover:text-blue-300"
                  >
                    View Full Details →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowApplyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#2C3E50] rounded-2xl p-6 max-w-md w-full border border-gray-700"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Apply for {job.title}</h3>
                <button
                  onClick={() => setShowApplyModal(false)}
                  className="p-1 hover:bg-[#1E2A3A] rounded-full transition-colors"
                >
                  <X className="h-5 w-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                    placeholder="Enter your phone"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Resume</label>
                  <input
                    type="file"
                    className="w-full px-4 py-2 bg-[#1E2A3A] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                    accept=".pdf,.doc,.docx"
                  />
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all">
                  Submit Application
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default JobCard;