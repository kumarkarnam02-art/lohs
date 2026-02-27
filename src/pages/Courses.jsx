import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { coursesData } from '../data/coursesData';
import CourseCard from '../components/CourseCard';
import AvatarDemoVideo from '../components/AvatarDemoVideo';
import { 
  Phone, 
  Search, 
  Filter, 
  BookOpen, 
  Clock, 
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  GraduationCap,
  AlertCircle,
  User,
  Mail,
  Calendar,
  BookMarked,
  CheckCircle,
  X,
  Send,
  Users,
  Gift,
  Star,
  Shield,
  Bot,
  Video,
  Mic,
  Camera,
  Monitor,
  Headphones,
  PlayCircle,
  Volume2,
  Globe,
  Zap,
  Cpu,
  Cloud,
  Code,
  Database,
  LineChart,
  BarChart,
  Activity,
  GitBranch,
  Box,
  Container,
  Layers,
  Lock,
  Network,
  Server,
  Smartphone,
  Wifi,
  Brain,
  Sparkle,
  Youtube,
  Film,
  Clapperboard
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

// Extend courses data with new courses
const extendedCoursesData = [
  ...coursesData,
  {
    id: coursesData.length + 1,
    title: " Azure Data base Engineer",
    icon: "☁️",
    duration: "4 Months",
    description: "Master Microsoft Azure cloud services, architecture, and deployment",
    curriculum: ["Azure Fundamentals", "Azure Architecture", "Azure DevOps", "Cloud Security", "Infrastructure as Code"],
    companies: ["Microsoft", "Infosys", "TCS", "Accenture", "Cognizant"],
    category: "Cloud Computing"
  },
  {
    id: coursesData.length + 2,
    title: "ServiceNow Developer",
    icon: "🔧",
    duration: "3 Months",
    description: "Become a certified ServiceNow developer for IT service management",
    curriculum: ["ServiceNow Platform", "ITSM Fundamentals", "Scripting", "Workflow Automation", "Service Portal"],
    companies: ["Deloitte", "Accenture", "Infosys", "TCS", "Capgemini"],
    category: "IT Service Management"
  },
  {
    id: coursesData.length + 3,
    title: "DevOps Engineering",
    icon: "🔄",
    duration: "4 Months",
    description: "Complete DevOps lifecycle with CI/CD, containers, and monitoring",
    curriculum: ["Git & Version Control", "Jenkins", "Docker", "Kubernetes", "Terraform", "AWS/Azure DevOps"],
    companies: ["Amazon", "Google", "Microsoft", "Infosys", "Wipro"],
    category: "DevOps"
  }
];

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [visibleCourses, setVisibleCourses] = useState(6);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);
  
  // Enrollment modal state
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollmentStep, setEnrollmentStep] = useState(1);
  const [enrollmentData, setEnrollmentData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    passedOut: '',
    experience: '',
    mode: 'online'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // AI Avatar Interview State
  const [showAvatarInterview, setShowAvatarInterview] = useState(false);
  const [interviewStep, setInterviewStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [avatarMessage, setAvatarMessage] = useState("Hello! I'm your AI avatar interviewer. Let's assess your skills to find the perfect course for you.");
  const [userResponses, setUserResponses] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [interviewResults, setInterviewResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Avatar interview questions
  const interviewQuestions = [
    {
      id: 1,
      question: "What is your educational background and which field are you most interested in?",
      options: ["Computer Science/IT", "Electronics/Engineering", "Commerce/Business", "Mathematics/Statistics", "Other"]
    },
    {
      id: 2,
      question: "Rate your programming knowledge on a scale of 1-5",
      options: ["1 - Beginner", "2 - Basic", "3 - Intermediate", "4 - Advanced", "5 - Expert"]
    },
    {
      id: 3,
      question: "Which area interests you the most?",
      options: ["Cloud Computing (Azure/AWS)", "DevOps & Automation", "Data Science/AI", "Web Development", "IT Service Management"]
    },
    {
      id: 4,
      question: "Do you have any prior work experience?",
      options: ["Fresher (0 years)", "1-2 years", "3-5 years", "5+ years"]
    },
    {
      id: 5,
      question: "What's your preferred learning style?",
      options: ["Self-paced online", "Instructor-led live", "Classroom training", "Project-based learning"]
    }
  ];

  // Check if coursesData exists and has data
  useEffect(() => {
    if (extendedCoursesData && extendedCoursesData.length > 0) {
      setFilteredCourses(extendedCoursesData);
      setLoading(false);
    } else {
      console.error('coursesData is empty or undefined');
      setLoading(false);
    }
  }, []);

  const durations = ['all', '2 Months', '3 Months', '4 Months'];

  // Filter courses based on search and duration
  useEffect(() => {
    if (extendedCoursesData && extendedCoursesData.length > 0) {
      const filtered = extendedCoursesData.filter(course => {
        const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             course.description?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDuration = selectedDuration === 'all' || course.duration === selectedDuration;
        return matchesSearch && matchesDuration;
      });
      setFilteredCourses(filtered);
    }
  }, [searchTerm, selectedDuration]);

  // Handle enrollment
  const handleEnrollClick = (course) => {
    setSelectedCourse(course);
    setShowEnrollModal(true);
    setEnrollmentStep(1);
  };

  const handleEnrollmentSubmit = async () => {
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success(`Successfully enrolled in ${selectedCourse.title}!`, {
      duration: 5000,
      icon: '🎉',
      style: {
        background: '#2C3E50',
        color: '#fff',
      }
    });
    
    setShowEnrollModal(false);
    setEnrollmentStep(1);
    setEnrollmentData({
      name: '',
      email: '',
      phone: '',
      qualification: '',
      passedOut: '',
      experience: '',
      mode: 'online'
    });
    setIsSubmitting(false);
  };

  const handleInputChange = (e) => {
    setEnrollmentData({
      ...enrollmentData,
      [e.target.name]: e.target.value
    });
  };

  // Avatar Interview Functions
  const startAvatarInterview = () => {
    setShowAvatarInterview(true);
    setInterviewStep(1);
    setCurrentQuestion(0);
    setUserResponses([]);
    setAvatarMessage("Hello! I'm your AI avatar interviewer. Let's assess your skills to find the perfect course for you.");
  };

  const handleAvatarResponse = (response) => {
    const newResponses = [...userResponses, {
      question: interviewQuestions[currentQuestion].question,
      answer: response
    }];
    setUserResponses(newResponses);

    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setAvatarMessage(interviewQuestions[currentQuestion + 1].question);
    } else {
      // Interview completed - analyze responses
      setIsAnalyzing(true);
      setAvatarMessage("Thank you for completing the interview! I'm analyzing your responses to recommend the best course for you...");
      
      setTimeout(() => {
        // Analyze responses and generate course recommendations
        const recommendations = analyzeResponses(newResponses);
        setInterviewResults(recommendations);
        setIsAnalyzing(false);
        setInterviewStep(2);
        setAvatarMessage("Based on your responses, here are my personalized course recommendations for you!");
      }, 3000);
    }
  };

  const analyzeResponses = (responses) => {
    // Simple analysis logic - in real app, this would be more sophisticated
    const interests = responses.map(r => r.answer).join(' ').toLowerCase();
    let recommendedCourses = [];

    if (interests.includes('cloud') || interests.includes('azure') || interests.includes('aws')) {
      recommendedCourses.push(extendedCoursesData.find(c => c.title === "Microsoft Azure Engineer"));
    }
    if (interests.includes('devops') || interests.includes('ci/cd') || interests.includes('docker')) {
      recommendedCourses.push(extendedCoursesData.find(c => c.title === "DevOps Engineering"));
    }
    if (interests.includes('service') || interests.includes('itsm')) {
      recommendedCourses.push(extendedCoursesData.find(c => c.title === "ServiceNow Developer"));
    }
    if (interests.includes('data') || interests.includes('python') || interests.includes('analytics')) {
      recommendedCourses.push(extendedCoursesData.find(c => c.title === "Data Science with Python"));
    }
    if (interests.includes('business') || interests.includes('bi') || interests.includes('power bi')) {
      recommendedCourses.push(extendedCoursesData.find(c => c.title === "Power BI + SQL + DAX"));
    }

    return recommendedCourses.filter(Boolean).slice(0, 3);
  };

  const resetAvatarInterview = () => {
    setShowAvatarInterview(false);
    setInterviewStep(1);
    setCurrentQuestion(0);
    setUserResponses([]);
    setInterviewResults(null);
    setAvatarMessage("Hello! I'm your AI avatar interviewer. Let's assess your skills to find the perfect course for you.");
  };

  // Video play/pause
  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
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

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#1E2A3A] flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-300">Loading courses...</p>
        </div>
      </div>
    );
  }

  // Show error if no courses data
  if (!extendedCoursesData || extendedCoursesData.length === 0) {
    return (
      <div className="min-h-screen bg-[#1E2A3A] flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto p-8 bg-[#2C3E50] rounded-2xl shadow-2xl">
          <AlertCircle className="h-16 w-16 text-blue-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Courses Found</h2>
          <p className="text-gray-300 mb-4">Unable to load course data. Please try again later.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1E2A3A]">
      <Toaster position="top-center" />
      
      {/* AI Avatar Classes Video Section */}
      <section className="py-12 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="inline-block mb-4"
              >
                <div className="relative">
                  <Film className="h-16 w-16 text-purple-400 mx-auto" />
                  <motion.div
                    className="absolute inset-0 border-4 border-purple-400/30 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                AI Avatar <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Classes</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Experience the future of learning with our AI-powered avatar instructors
              </p>
            </div>
          </AnimatedSection>

          {/* Demo Video Component */}
          <AvatarDemoVideo />

          {/* Feature Cards */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Bot,
                title: "AI Avatar Instructors",
                description: "Learn from advanced AI avatars that adapt to your learning style"
              },
              {
                icon: Video,
                title: "Interactive Video Sessions",
                description: "Engage in real-time video interactions with avatar trainers"
              },
              {
                icon: Brain,
                title: "Personalized Learning Path",
                description: "AI analyzes your progress and customizes the curriculum"
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-[#2C3E50] rounded-xl p-6 text-center border border-purple-800/50"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-300">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Avatar Interview Modal */}
      <AnimatePresence>
        {showAvatarInterview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setShowAvatarInterview(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#2C3E50] rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-purple-800/50"
              onClick={e => e.stopPropagation()}
            >
              {/* Avatar Interview Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white sticky top-0">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <Bot className="h-10 w-10" />
                    <div>
                      <h3 className="text-2xl font-bold">AI Avatar Interview</h3>
                      <p className="text-white/80">Coming Soon - 2026</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAvatarInterview(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <div className="flex items-center space-x-2 text-sm bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <Sparkle className="h-4 w-4 text-yellow-300" />
                  <span>AI-powered skill assessment • Personalized course recommendations • Real-time avatar interaction</span>
                </div>
              </div>

              <div className="p-6">
                {/* Avatar Video Preview */}
                <div className="mb-6 bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl p-4 border border-purple-800/50">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                        <Bot className="h-10 w-10 text-white" />
                      </div>
                      <motion.div
                        className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="bg-[#1E2A3A] rounded-lg p-3">
                        <p className="text-white">{avatarMessage}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recording Indicator */}
                  {isRecording && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3 flex items-center space-x-2 text-sm"
                    >
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-red-400">Recording your response...</span>
                    </motion.div>
                  )}
                </div>

                {interviewStep === 1 && !isAnalyzing && (
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-white">Question {currentQuestion + 1} of {interviewQuestions.length}</h4>
                    <p className="text-lg text-gray-300 mb-6">{interviewQuestions[currentQuestion].question}</p>
                    
                    <div className="space-y-3">
                      {interviewQuestions[currentQuestion].options.map((option, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAvatarResponse(option)}
                          className="w-full text-left p-4 bg-[#3A4A5A] rounded-lg hover:bg-[#4A5A6A] transition-colors text-white border border-gray-600"
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>

                    <div className="mt-6 flex justify-between items-center">
                      <button
                        onClick={() => setShowAvatarInterview(false)}
                        className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                      >
                        Cancel
                      </button>
                      <div className="flex space-x-1">
                        {interviewQuestions.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-2 h-2 rounded-full ${
                              idx === currentQuestion ? 'bg-purple-500' : 'bg-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="text-center py-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
                    />
                    <p className="text-xl text-white mb-2">Analyzing your responses...</p>
                    <p className="text-gray-400">Our AI is finding the perfect course for you</p>
                  </div>
                )}

                {interviewStep === 2 && interviewResults && (
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-white">Recommended Courses for You</h4>
                    <div className="space-y-4">
                      {interviewResults.map((course, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-[#3A4A5A] rounded-xl p-4 border border-purple-800/50"
                        >
                          <div className="flex items-start space-x-4">
                            <span className="text-4xl">{course.icon}</span>
                            <div className="flex-1">
                              <h5 className="font-bold text-lg text-white">{course.title}</h5>
                              <p className="text-sm text-gray-300 mb-2">{course.description}</p>
                              <div className="flex items-center justify-between mt-2">
                                <span className="text-sm text-purple-400">{course.duration}</span>
                                <button
                                  onClick={() => {
                                    setShowAvatarInterview(false);
                                    handleEnrollClick(course);
                                  }}
                                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                                >
                                  Enroll Now
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 flex justify-center">
                      <button
                        onClick={resetAvatarInterview}
                        className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                      >
                        Start New Interview
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-[#1E2A3A] border-t border-gray-700">
                <p className="text-xs text-gray-400 text-center">
                  🤖 AI Avatar Interview • Coming Soon in 2026 • Voice & Video enabled
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enrollment Modal */}
      <AnimatePresence>
        {showEnrollModal && selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowEnrollModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#2C3E50] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white sticky top-0">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="h-8 w-8" />
                    <div>
                      <h3 className="text-2xl font-bold">Enroll in Course</h3>
                      <p className="text-white/90">{selectedCourse.title}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowEnrollModal(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="px-6 pt-6">
                <div className="flex items-center justify-between mb-8">
                  {[1, 2].map((step) => (
                    <div key={step} className="flex items-center flex-1">
                      <div className={`relative`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          enrollmentStep >= step 
                            ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white' 
                            : 'bg-[#3A4A5A] text-gray-300'
                        }`}>
                          {enrollmentStep > step ? '✓' : step}
                        </div>
                      </div>
                      {step < 2 && (
                        <div className={`flex-1 h-1 mx-2 ${
                          enrollmentStep > step ? 'bg-blue-600' : 'bg-[#3A4A5A]'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between px-2 text-sm text-gray-300 -mt-4 mb-6">
                  <span>Personal Info</span>
                  <span>Course Details</span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 text-white">
                {enrollmentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-300">Personal Information</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <User className="h-4 w-4 inline mr-1" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={enrollmentData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-[#3A4A5A] rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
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
                          value={enrollmentData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-[#3A4A5A] rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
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
                          value={enrollmentData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-[#3A4A5A] rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                          placeholder="Enter your 10-digit phone number"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Qualification
                          </label>
                          <select
                            name="qualification"
                            value={enrollmentData.qualification}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-[#3A4A5A] rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                          >
                            <option value="">Select</option>
                            <option value="B.Tech">B.Tech</option>
                            <option value="B.Sc">B.Sc</option>
                            <option value="MCA">MCA</option>
                            <option value="MBA">MBA</option>
                            <option value="B.Pharmacy">B.Pharmacy</option>
                            <option value="Other">Other Graduate</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Passed Out Year
                          </label>
                          <select
                            name="passedOut"
                            value={enrollmentData.passedOut}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-[#3A4A5A] rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                          >
                            <option value="">Select</option>
                            <option value="2022">2022</option>
                            <option value="2023">2023</option>
                            <option value="2024">2024</option>
                            <option value="2025">2025</option>
                            <option value="2026">2026</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {enrollmentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-300">Course Details</h4>
                    
                    {/* Selected Course Summary */}
                    <div className="bg-[#3A4A5A] rounded-xl p-4 mb-6">
                      <div className="flex items-start space-x-4">
                        <span className="text-4xl">{selectedCourse.icon}</span>
                        <div>
                          <h5 className="font-bold text-lg text-white">{selectedCourse.title}</h5>
                          <p className="text-sm text-gray-300 mb-2">{selectedCourse.description}</p>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="flex items-center text-gray-300">
                              <Clock className="h-4 w-4 mr-1 text-blue-400" />
                              {selectedCourse.duration}
                            </span>
                            <span className="flex items-center text-gray-300">
                              <Users className="h-4 w-4 mr-1 text-blue-400" />
                              Batch starts soon
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Preferred Learning Mode
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                          {['online', 'classroom'].map((mode) => (
                            <label key={mode} className="flex items-center space-x-2 p-3 bg-[#3A4A5A] rounded-lg cursor-pointer hover:bg-[#4A5A6A] transition-colors">
                              <input
                                type="radio"
                                name="mode"
                                value={mode}
                                checked={enrollmentData.mode === mode}
                                onChange={handleInputChange}
                                className="text-blue-600"
                              />
                              <span className="capitalize text-white">{mode} Mode</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Years of Experience
                        </label>
                        <select
                          name="experience"
                          value={enrollmentData.experience}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-[#3A4A5A] rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                        >
                          <option value="">Select experience</option>
                          <option value="fresher">Fresher (0-1 years)</option>
                          <option value="1-3">1-3 years</option>
                          <option value="3-5">3-5 years</option>
                          <option value="5+">5+ years</option>
                        </select>
                      </div>

                      {/* Terms and Conditions */}
                      <div className="bg-blue-900/30 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <Shield className="h-5 w-5 text-blue-400 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-blue-300">Free Enrollment</p>
                            <p className="text-sm text-blue-200">No payment required. Our counselor will contact you for further steps.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-700 bg-[#2C3E50] flex justify-between">
                {enrollmentStep > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setEnrollmentStep(prev => prev - 1)}
                    className="px-6 py-3 border border-gray-600 rounded-lg font-semibold text-gray-300 hover:bg-[#3A4A5A] transition-colors"
                  >
                    Previous
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (enrollmentStep < 2) {
                      setEnrollmentStep(prev => prev + 1);
                    } else {
                      handleEnrollmentSubmit();
                    }
                  }}
                  disabled={isSubmitting}
                  className={`px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center ${
                    enrollmentStep === 1 ? 'ml-auto' : ''
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                      Processing...
                    </>
                  ) : (
                    <>
                      {enrollmentStep === 2 ? 'Submit Enrollment' : 'Continue'}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-500/10 rounded-full"
            style={{
              width: Math.random() * 300 + 50,
              height: Math.random() * 300 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, Math.random() + 0.5, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
        
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      </div>

      <div className="container-custom relative z-10 pt-24 pb-16">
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
                <BookOpen className="h-16 w-16 text-blue-400 mx-auto" />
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
              Courses <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Offered</span>
            </motion.h1>

            <motion.p 
              className="text-gray-300 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Industry-aligned curriculum designed for placement in top MNCs
            </motion.p>
          </div>
        </AnimatedSection>

        {/* AI Avatar Interview Promo */}
        <AnimatedSection variants={scaleIn}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            onClick={startAvatarInterview}
            className="mb-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white cursor-pointer relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10"
              animate={{ scale: [1, 1.5] }}
              transition={{ duration: 0.3 }}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Bot className="h-12 w-12" />
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold flex items-center">
                    AI Avatar Interview
                    <Sparkle className="h-5 w-5 ml-2 text-yellow-300" />
                  </h3>
                  <p className="text-white/80">Get personalized course recommendations through AI-powered interview • Coming Soon 2026</p>
                </div>
              </div>
              <ChevronRight className="h-8 w-8 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Stats Section */}
        <AnimatedSection variants={scaleIn}>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: BookOpen, value: extendedCoursesData.length, label: "Total Courses" },
              { icon: Users, value: "5000+", label: "Students Enrolled" },
              { icon: TrendingUp, value: "100%", label: "Placement" },
              { icon: Award, value: "50+", label: "Hiring Partners" }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-[#2C3E50] rounded-xl p-4 text-center hover:bg-[#3A4A5A] transition-all cursor-pointer"
                >
                  <Icon className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatedSection>

        {/* Search and Filter Section */}
        <AnimatedSection variants={fadeInUp}>
          <motion.div 
            className="bg-[#2C3E50] rounded-2xl shadow-xl p-6 mb-12"
            whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
          >
            <div className="grid md:grid-cols-2 gap-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search courses..."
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

              {/* Duration Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1E2A3A] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                >
                  {durations.map(dur => (
                    <option key={dur} value={dur}>
                      {dur === 'all' ? 'All Durations' : dur}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <motion.div 
              className="mt-4 text-sm text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Found <span className="font-semibold text-blue-400">{filteredCourses.length}</span> courses
            </motion.div>
          </motion.div>
        </AnimatedSection>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCourses.slice(0, visibleCourses).map((course, index) => (
              <motion.div
                key={course.id}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <CourseCard 
                  course={course} 
                  onEnrollClick={() => handleEnrollClick(course)}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-[#2C3E50] rounded-2xl shadow-lg"
          >
            <GraduationCap className="h-20 w-20 mx-auto text-gray-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No courses found</h3>
            <p className="text-gray-300">Try adjusting your search or filter criteria</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setSelectedDuration('all');
              }}
              className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg transition-colors"
            >
              Clear Filters
            </motion.button>
          </motion.div>
        )}

        {/* Load More Button */}
        {filteredCourses.length > visibleCourses && (
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCourses(prev => prev + 3)}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all inline-flex items-center group"
            >
              Load More Courses
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        )}

        {/* Benefits Banner */}
        <AnimatedSection variants={scaleIn}>
          <motion.div 
            className="mt-16 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-8 text-white"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex flex-wrap items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Gift className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Free Enrollment</h3>
                  <p className="text-white/90">Start your learning journey today</p>
                </div>
              </div>
              <button
                onClick={() => {
                  if (extendedCoursesData[0]) {
                    setSelectedCourse(extendedCoursesData[0]);
                    setShowEnrollModal(true);
                  }
                }}
                className="px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Enroll Now
              </button>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Contact Banner */}
        <AnimatedSection variants={fadeInUp}>
          <div className="mt-10 bg-[#2C3E50] rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <Phone className="h-10 w-10 text-blue-400" />
                <div>
                  <h3 className="text-lg font-semibold text-white">Need help choosing a course?</h3>
                  <p className="text-sm text-gray-300">Talk to our career counselors</p>
                </div>
              </div>
              <a
                href="tel:+919573344275"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Call +91 95733 44275
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Courses;