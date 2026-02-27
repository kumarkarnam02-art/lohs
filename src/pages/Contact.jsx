import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  GraduationCap, 
  Briefcase,
  Clock,
  CheckCircle,
  Sparkles,
  MessageSquare,
  User,
  Calendar,
  BookOpen,
  Award,
  Heart,
  Globe,
  ChevronRight,
  X,
  CreditCard,
  Wallet,
  Smartphone,
  Building,
  Shield,
  Gift,
  Users,
  Star,
  Target,
  Zap,
  BookMarked,
  Download,
  FileText,
  AlertCircle,
  ThumbsUp
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const Contact = () => {
  // Enquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    passedOut: '',
    course: '',
    message: '',
    consent: false
  });

  // Enrollment Modal State
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [enrollmentStep, setEnrollmentStep] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollmentData, setEnrollmentData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    passedOut: '',
    experience: '',
    mode: 'online',
    paymentMethod: 'online',
    address: '',
    city: '',
    pincode: '',
    emergencyContact: '',
    hearAbout: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hi! 👋 How can I help you today?' }
  ]);

  // Refs to track if component is mounted
  const isMounted = useRef(true);

  // Course list for enrollment
  const courses = useMemo(() => [
    "Power BI + SQL + DAX",
    "Tableau + SQL",
    "Data Science with R",
    "Data Science with Python",
    "Big Data (Hadoop)",
    "Clinical SAS Programming",
    "SAS Programming",
    "Credit Risk Modeling"
  ], []);

  // Optimized handlers with useCallback - these don't change on re-renders
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    
    // Use functional update to prevent dependency on current state
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    setFormErrors(prev => {
      if (prev[name]) {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      }
      return prev;
    });
  }, []); // Empty dependency array - function never changes

  const handleEnrollmentChange = useCallback((e) => {
    const { name, value } = e.target;
    
    // Use functional update to prevent dependency on current state
    setEnrollmentData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    setFormErrors(prev => {
      if (prev[name]) {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      }
      return prev;
    });
  }, []); // Empty dependency array - function never changes

  const validateForm = useCallback(() => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone)) errors.phone = 'Invalid phone number';
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    if (!formData.consent) errors.consent = 'Please agree to the terms';
    return errors;
  }, [formData.name, formData.phone, formData.email, formData.consent]);

  const validateEnrollmentStep = useCallback((step) => {
    const errors = {};
    
    if (step === 1) {
      if (!enrollmentData.name.trim()) errors.name = 'Name is required';
      if (!enrollmentData.email.trim()) errors.email = 'Email is required';
      else if (!/^\S+@\S+\.\S+$/.test(enrollmentData.email)) errors.email = 'Invalid email format';
      if (!enrollmentData.phone.trim()) errors.phone = 'Phone is required';
      else if (!/^\d{10}$/.test(enrollmentData.phone)) errors.phone = 'Invalid phone number';
    }
    
    if (step === 2) {
      if (!enrollmentData.qualification) errors.qualification = 'Qualification is required';
      if (!enrollmentData.passedOut) errors.passedOut = 'Passed out year is required';
    }
    
    if (step === 3) {
      if (!enrollmentData.address) errors.address = 'Address is required';
      if (!enrollmentData.city) errors.city = 'City is required';
      if (!enrollmentData.pincode) errors.pincode = 'Pincode is required';
    }
    
    return errors;
  }, [enrollmentData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error('Please fill all required fields correctly');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (isMounted.current) {
      toast.success('Thank you! We will contact you soon.', {
        icon: '🎉',
        duration: 4000,
        style: {
          background: '#2C3E50',
          color: '#fff',
        }
      });
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        qualification: '',
        passedOut: '',
        course: '',
        message: '',
        consent: false
      });
      
      setIsSubmitting(false);
    }
  }, [validateForm]);

  const handleEnrollmentSubmit = useCallback(async () => {
    const errors = validateEnrollmentStep(enrollmentStep);
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error('Please fill all required fields');
      return;
    }

    if (enrollmentStep < 4) {
      setEnrollmentStep(prev => prev + 1);
      setFormErrors({});
    } else {
      setIsSubmitting(true);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (isMounted.current) {
        toast.success('🎉 Enrollment Successful! Check your email for confirmation.', {
          duration: 5000,
          icon: '🎓',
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
          mode: 'online',
          paymentMethod: 'online',
          address: '',
          city: '',
          pincode: '',
          emergencyContact: '',
          hearAbout: ''
        });
        setIsSubmitting(false);
      }
    }
  }, [enrollmentStep, validateEnrollmentStep]);

  const handleChatSend = useCallback((e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    
    setChatMessages(prev => [
      ...prev,
      { type: 'user', text: chatMessage },
      { type: 'bot', text: 'Thanks for your message! Our team will respond shortly. Meanwhile, you can call us at +91 95733 44275 for immediate assistance.' }
    ]);
    setChatMessage('');
  }, [chatMessage]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Animation variants - memoized to prevent recreation
  const fadeInUp = useMemo(() => ({
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }), []);

  const fadeInScale = useMemo(() => ({
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  }), []);

  const staggerContainer = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }), []);

  const slideInLeft = useMemo(() => ({
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  }), []);

  const slideInRight = useMemo(() => ({
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  }), []);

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

  // Unified color scheme - Using only Blue and Purple variations
  const primaryGradient = useMemo(() => "from-blue-600 to-purple-600", []);
  const secondaryGradient = useMemo(() => "from-blue-500 to-purple-500", []);
  const accentGradient = useMemo(() => "from-blue-400 to-purple-400", []);
  const cardBg = useMemo(() => "bg-[#1E2A3A]/90 backdrop-blur-sm border border-gray-800/50", []);

  // Contact info cards - All using same gradient family
  const contactInfo = useMemo(() => [
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 95733 44275",
      sub: "Mon-Sat, 9AM-7PM",
      gradient: primaryGradient,
      bg: "bg-blue-900/20",
      border: "border-blue-800/30",
      iconBg: "bg-blue-500/20",
      action: "tel:+919573344275"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: "lohssoftwaresolutions@gmail.com",
      sub: "24/7 Support",
      gradient: primaryGradient,
      bg: "bg-purple-900/20",
      border: "border-purple-800/30",
      iconBg: "bg-purple-500/20",
      action: "mailto:lohssoftwaresolutions@gmail.com"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "A Square business center Ramnagar, Vishakapatnam",
      sub: "Andhrapradesh, India",
      gradient: primaryGradient,
      bg: "bg-indigo-900/20",
      border: "border-indigo-800/30",
      iconBg: "bg-indigo-500/20",
      action: "#"
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: "9:00 AM - 7:00 PM",
      sub: "Monday to Saturday",
      gradient: primaryGradient,
      bg: "bg-blue-900/20",
      border: "border-blue-800/30",
      iconBg: "bg-blue-500/20",
      action: "#"
    }
  ], [primaryGradient]);

  // Feature Cards - All using the same gradient family
  const featureCards = useMemo(() => [
    {
      icon: GraduationCap,
      title: "Eligibility",
      description: "2022 to 2026 PASSOUT",
      subtext: "Degree | B.Tech | B.Pharmacy | MBA | Any Graduate",
      gradient: primaryGradient,
      badge: "Check your eligibility"
    },
    {
      icon: Briefcase,
      title: "Placements",
      description: "100% Placement Assistance",
      items: ["Banking", "Sales", "Insurance", "Finance"],
      gradient: secondaryGradient,
      badge: "View placement stats"
    },
    {
      icon: Globe,
      title: "Quick Info",
      items: [
        { icon: Mail, text: "lohssoftwaresolutions.com" },
        { icon: MapPin, text: "Andhrapradesh, India" }
      ],
      gradient: accentGradient
    },
    {
      icon: BookMarked,
      title: "Ready to Enroll?",
      description: "Get 20% early bird discount",
      gradient: "from-blue-500 to-purple-500",
      cta: "Enroll Now →"
    }
  ], [primaryGradient, secondaryGradient, accentGradient]);

  // Stats cards
  const stats = useMemo(() => [
    { icon: Users, value: "5000+", label: "Students", gradient: "from-blue-600 to-purple-600" },
    { icon: Award, value: "100%", label: "Placement", gradient: "from-blue-500 to-purple-500" },
    { icon: Briefcase, value: "50+", label: "Companies", gradient: "from-blue-600 to-purple-600" },
    { icon: Star, value: "4.9", label: "Rating", gradient: "from-blue-500 to-purple-500" }
  ], []);

  // FAQ data
  const faqs = useMemo(() => [
    {
      question: "What courses do you offer?",
      answer: "We offer Power BI, Tableau, Data Science with Python/R, Big Data, Clinical SAS, and Credit Risk Modeling."
    },
    {
      question: "What is the eligibility criteria?",
      answer: "2022 to 2026 passouts with Degree, B.Tech, B.Pharmacy, MBA, or Any Graduate are eligible."
    },
    {
      question: "Do you provide placement assistance?",
      answer: "Yes! We provide 100% placement assistance in Banking, Sales, Insurance, and Finance sectors."
    },
    {
      question: "How can I enroll?",
      answer: "You can call us at +91 95733 44275 or fill the enquiry form. Our counselor will guide you."
    }
  ], []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B1120] to-[#1E2A3A] pt-24 pb-16 relative overflow-hidden">
      <Toaster position="top-center" />
      
      {/* Animated Background - with all particles restored */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Floating Particles - restored to original count */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 2 === 0 ? 'rgba(59, 130, 246, 0.2)' : 'rgba(139, 92, 246, 0.2)',
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Enrollment Modal - with all content restored */}
      <AnimatePresence>
        {showEnrollModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setShowEnrollModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#1E2A3A] rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-800"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`bg-gradient-to-r ${primaryGradient} p-6 text-white sticky top-0 z-10`}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-xl">
                      <BookOpen className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Course Enrollment</h3>
                      <p className="text-white/80">Complete your registration in 4 easy steps</p>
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
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className="flex items-center flex-1">
                      <div className={`relative`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                          enrollmentStep >= step 
                            ? `bg-gradient-to-r ${primaryGradient} text-white shadow-lg shadow-blue-600/30` 
                            : 'bg-[#0B1120] text-gray-500 border border-gray-800'
                        }`}>
                          {enrollmentStep > step ? '✓' : step}
                        </div>
                      </div>
                      {step < 4 && (
                        <div className={`flex-1 h-1 mx-2 rounded-full ${
                          enrollmentStep > step ? `bg-gradient-to-r ${primaryGradient}` : 'bg-gray-800'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between px-2 text-sm text-gray-400 -mt-4 mb-6">
                  <span>Personal</span>
                  <span>Education</span>
                  <span>Address</span>
                  <span>Payment</span>
                </div>
              </div>

              {/* Modal Body - all steps restored */}
              <div className="p-6 text-white">
                {enrollmentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Personal Information</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <User className="h-4 w-4 inline mr-1 text-blue-400" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={enrollmentData.name}
                          onChange={handleEnrollmentChange}
                          className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                            formErrors.name ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                          }`}
                          placeholder="Enter your full name"
                        />
                        {formErrors.name && (
                          <p className="text-red-400 text-xs mt-1">{formErrors.name}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            <Mail className="h-4 w-4 inline mr-1 text-blue-400" />
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={enrollmentData.email}
                            onChange={handleEnrollmentChange}
                            className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                              formErrors.email ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                            }`}
                            placeholder="Your email"
                          />
                          {formErrors.email && (
                            <p className="text-red-400 text-xs mt-1">{formErrors.email}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            <Phone className="h-4 w-4 inline mr-1 text-blue-400" />
                            Phone *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={enrollmentData.phone}
                            onChange={handleEnrollmentChange}
                            className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                              formErrors.phone ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                            }`}
                            placeholder="10-digit number"
                          />
                          {formErrors.phone && (
                            <p className="text-red-400 text-xs mt-1">{formErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <Phone className="h-4 w-4 inline mr-1 text-blue-400" />
                          Emergency Contact (Optional)
                        </label>
                        <input
                          type="tel"
                          name="emergencyContact"
                          value={enrollmentData.emergencyContact}
                          onChange={handleEnrollmentChange}
                          className="w-full px-4 py-3 bg-[#0B1120] border border-gray-700 hover:border-blue-500 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all"
                          placeholder="Emergency contact number"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {enrollmentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Educational Details</h4>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            <GraduationCap className="h-4 w-4 inline mr-1 text-blue-400" />
                            Qualification *
                          </label>
                          <select
                            name="qualification"
                            value={enrollmentData.qualification}
                            onChange={handleEnrollmentChange}
                            className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white ${
                              formErrors.qualification ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                            }`}
                          >
                            <option value="">Select Qualification</option>
                            <option value="B.Tech">B.Tech</option>
                            <option value="B.Sc">B.Sc</option>
                            <option value="MCA">MCA</option>
                            <option value="MBA">MBA</option>
                            <option value="B.Pharmacy">B.Pharmacy</option>
                            <option value="Degree">Degree</option>
                            <option value="Other">Other Graduate</option>
                          </select>
                          {formErrors.qualification && (
                            <p className="text-red-400 text-xs mt-1">{formErrors.qualification}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            <Calendar className="h-4 w-4 inline mr-1 text-blue-400" />
                            Passed Out Year *
                          </label>
                          <select
                            name="passedOut"
                            value={enrollmentData.passedOut}
                            onChange={handleEnrollmentChange}
                            className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white ${
                              formErrors.passedOut ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                            }`}
                          >
                            <option value="">Select Year</option>
                            <option value="2022">2022</option>
                            <option value="2023">2023</option>
                            <option value="2024">2024</option>
                            <option value="2025">2025</option>
                            <option value="2026">2026</option>
                          </select>
                          {formErrors.passedOut && (
                            <p className="text-red-400 text-xs mt-1">{formErrors.passedOut}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <BookOpen className="h-4 w-4 inline mr-1 text-blue-400" />
                          Select Course *
                        </label>
                        <select
                          name="course"
                          value={enrollmentData.course}
                          onChange={handleEnrollmentChange}
                          className="w-full px-4 py-3 bg-[#0B1120] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white hover:border-blue-500 transition-all"
                        >
                          <option value="">Select Course</option>
                          {courses.map((course, idx) => (
                            <option key={idx} value={course}>{course}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <Briefcase className="h-4 w-4 inline mr-1 text-blue-400" />
                          Years of Experience
                        </label>
                        <select
                          name="experience"
                          value={enrollmentData.experience}
                          onChange={handleEnrollmentChange}
                          className="w-full px-4 py-3 bg-[#0B1120] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white hover:border-blue-500 transition-all"
                        >
                          <option value="">Select experience</option>
                          <option value="fresher">Fresher (0-1 years)</option>
                          <option value="1-3">1-3 years</option>
                          <option value="3-5">3-5 years</option>
                          <option value="5+">5+ years</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {enrollmentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Address Details</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <MapPin className="h-4 w-4 inline mr-1 text-blue-400" />
                          Address *
                        </label>
                        <textarea
                          name="address"
                          value={enrollmentData.address}
                          onChange={handleEnrollmentChange}
                          rows="3"
                          className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                            formErrors.address ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                          }`}
                          placeholder="Enter your full address"
                        />
                        {formErrors.address && (
                          <p className="text-red-400 text-xs mt-1">{formErrors.address}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            City *
                          </label>
                          <input
                            type="text"
                            name="city"
                            value={enrollmentData.city}
                            onChange={handleEnrollmentChange}
                            className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                              formErrors.city ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                            }`}
                            placeholder="City"
                          />
                          {formErrors.city && (
                            <p className="text-red-400 text-xs mt-1">{formErrors.city}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Pincode *
                          </label>
                          <input
                            type="text"
                            name="pincode"
                            value={enrollmentData.pincode}
                            onChange={handleEnrollmentChange}
                            className={`w-full px-4 py-3 bg-[#0B1120] border rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                              formErrors.pincode ? 'border-red-500' : 'border-gray-700 hover:border-blue-500'
                            }`}
                            placeholder="Pincode"
                          />
                          {formErrors.pincode && (
                            <p className="text-red-400 text-xs mt-1">{formErrors.pincode}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Preferred Learning Mode
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                          {['online', 'classroom'].map((mode) => (
                            <label key={mode} className="flex items-center space-x-2 p-3 bg-[#0B1120] border border-gray-700 rounded-lg cursor-pointer hover:bg-[#1E2A3A] transition-colors">
                              <input
                                type="radio"
                                name="mode"
                                value={mode}
                                checked={enrollmentData.mode === mode}
                                onChange={handleEnrollmentChange}
                                className="text-blue-600"
                              />
                              <span className="capitalize text-white">{mode} Mode</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {enrollmentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-xl font-bold mb-4 text-blue-400">Payment & Confirmation</h4>
                    
                    {/* Course Summary */}
                    <div className="bg-[#0B1120] rounded-xl p-4 mb-6 border border-gray-700">
                      <h5 className="font-semibold mb-3 text-white">Course Summary</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Course Fee:</span>
                          <span className="font-bold text-white">₹45,000</span>
                        </div>
                        <div className="flex justify-between text-emerald-400">
                          <span>Early Bird Discount:</span>
                          <span>- ₹9,000</span>
                        </div>
                        <div className="flex justify-between text-emerald-400">
                          <span>Scholarship:</span>
                          <span>- ₹5,000</span>
                        </div>
                        <div className="border-t border-gray-700 pt-2 mt-2 flex justify-between font-bold text-lg">
                          <span className="text-gray-300">Total Amount:</span>
                          <span className="text-blue-400">₹31,000</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-3">
                          <CreditCard className="h-4 w-4 inline mr-1 text-blue-400" />
                          Payment Method
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { value: 'online', label: 'Online Payment', icon: Smartphone },
                            { value: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                            { value: 'upi', label: 'UPI', icon: Wallet },
                            { value: 'netbanking', label: 'Net Banking', icon: Building }
                          ].map((method) => {
                            const Icon = method.icon;
                            return (
                              <label key={method.value} className="flex items-center space-x-2 p-3 bg-[#0B1120] border border-gray-700 rounded-lg cursor-pointer hover:bg-[#1E2A3A] transition-colors">
                                <input
                                  type="radio"
                                  name="paymentMethod"
                                  value={method.value}
                                  checked={enrollmentData.paymentMethod === method.value}
                                  onChange={handleEnrollmentChange}
                                  className="text-blue-600"
                                />
                                <Icon className="h-4 w-4 text-gray-400" />
                                <span className="text-sm text-white">{method.label}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          How did you hear about us?
                        </label>
                        <select
                          name="hearAbout"
                          value={enrollmentData.hearAbout}
                          onChange={handleEnrollmentChange}
                          className="w-full px-4 py-3 bg-[#0B1120] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white hover:border-blue-500 transition-all"
                        >
                          <option value="">Select</option>
                          <option value="google">Google Search</option>
                          <option value="social">Social Media</option>
                          <option value="friend">Friend/Family</option>
                          <option value="college">College</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      {/* Terms and Conditions */}
                      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <Shield className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-yellow-300">Terms & Conditions</p>
                            <p className="text-sm text-yellow-200">
                              By proceeding, you agree to our terms and conditions. Your enrollment will be confirmed after payment verification.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Consent Checkbox */}
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          className="mt-1 rounded border-gray-600 bg-[#0B1120] text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-300">
                          I confirm that the information provided is correct and I agree to the terms and conditions.
                        </span>
                      </label>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-800 bg-[#0B1120] flex justify-between">
                {enrollmentStep > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setEnrollmentStep(prev => prev - 1)}
                    className="px-6 py-3 border border-gray-700 rounded-lg font-semibold text-gray-300 hover:bg-gray-800 hover:text-white transition-all"
                  >
                    Previous
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEnrollmentSubmit}
                  disabled={isSubmitting}
                  className={`px-8 py-3 bg-gradient-to-r ${primaryGradient} text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-600/30 transition-all flex items-center ${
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
                      {enrollmentStep === 4 ? 'Confirm Enrollment' : 'Continue'}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-custom relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${primaryGradient} rounded-full blur-2xl opacity-50`} />
              <div className={`relative bg-gradient-to-r ${primaryGradient} p-4 rounded-full`}>
                <MessageSquare className="h-12 w-12 text-white" />
              </div>
            </div>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
              Get in Touch
            </span>
          </motion.h1>

          <motion.p 
            className="text-gray-300 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Have questions? We're here to help you start your career journey
          </motion.p>
        </div>

        {/* Live Chat Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          onClick={() => setShowChat(true)}
          className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r ${primaryGradient} text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all group`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <MessageSquare className="h-6 w-6" />
          <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
        </motion.button>

        {/* Quick Enroll Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          onClick={() => setShowEnrollModal(true)}
          className={`fixed bottom-6 right-24 z-50 bg-gradient-to-r ${primaryGradient} text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-xl transition-all group flex items-center space-x-2`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <BookMarked className="h-5 w-5" />
          <span className="font-semibold">Quick Enroll</span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-white animate-ping"></span>
        </motion.button>

        {/* Chat Modal */}
        <AnimatePresence>
          {showChat && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="fixed bottom-20 right-6 z-50 w-96 bg-[#1E2A3A] rounded-2xl shadow-2xl overflow-hidden border border-gray-800"
            >
              {/* Chat Header */}
              <div className={`bg-gradient-to-r ${primaryGradient} p-4 text-white flex justify-between items-center`}>
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <h3 className="font-bold">Live Chat</h3>
                </div>
                <button
                  onClick={() => setShowChat(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4 bg-[#0B1120]">
                {chatMessages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.type === 'user'
                          ? `bg-gradient-to-r ${primaryGradient} text-white rounded-br-none`
                          : 'bg-[#1E2A3A] text-gray-300 rounded-bl-none shadow-md border border-gray-800'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleChatSend} className="p-4 border-t border-gray-800 bg-[#0B1120]">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 bg-[#1E2A3A] border border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className={`bg-gradient-to-r ${primaryGradient} text-white p-2 rounded-lg hover:shadow-lg transition-all`}
                  >
                    <Send className="h-5 w-5" />
                  </motion.button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phone Number Banner */}
        <AnimatedSection variants={fadeInScale}>
          <motion.div 
            className={`bg-gradient-to-r ${primaryGradient} rounded-2xl p-8 text-white text-center mb-8 relative overflow-hidden cursor-pointer group`}
            whileHover={{ scale: 1.02 }}
            onClick={() => setShowEnrollModal(true)}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Animated Rings */}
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

            {/* Floating Icons */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-white opacity-10"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                }}
              >
                <Phone className="h-8 w-8" />
              </motion.div>
            ))}

            <div className="relative z-10">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-block p-4 bg-white/10 rounded-full mb-4"
              >
                <Phone className="h-12 w-12 text-yellow-300" />
              </motion.div>

              <motion.h2 
                className="text-3xl font-bold mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Call for Free Counseling
              </motion.h2>

              <motion.a 
                href="tel:+919573344275"
                className="text-5xl font-bold hover:text-yellow-300 transition-colors inline-block"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
              >
                +91 95733 44275
              </motion.a>

              <p className="mt-2 text-white/80">24/7 Support Available</p>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4"
              >
                <span className="inline-flex items-center space-x-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  <Gift className="h-4 w-4" />
                  <span>Click to Enroll & Get 20% Off</span>
                </span>
              </motion.div>
            </div>
          </motion.div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            {/* Contact Info Cards */}
            <AnimatedSection variants={staggerContainer}>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.a
                      key={index}
                      href={info.action}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className={`block bg-gradient-to-r ${info.gradient} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer relative overflow-hidden group border ${info.border}`}
                    >
                      <motion.div
                        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10"
                        animate={{ scale: [1, 1.5] }}
                        transition={{ duration: 0.3 }}
                      />
                      
                      <div className="relative z-10 flex items-start space-x-4">
                        <div className={`p-3 ${info.iconBg} rounded-lg backdrop-blur-sm`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{info.title}</h3>
                          <p className="text-xl font-bold">{info.details}</p>
                          <p className="text-sm text-white/80 mt-1">{info.sub}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Feature Cards */}
            <AnimatedSection variants={slideInLeft}>
              <motion.div 
                className={`bg-gradient-to-br ${primaryGradient} rounded-xl p-6 text-white shadow-lg cursor-pointer group`}
                whileHover={{ y: -5 }}
                onClick={() => setShowEnrollModal(true)}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-white/20 rounded-lg mr-3">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Eligibility</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-2xl font-bold text-yellow-300">2022 to 2026 PASSOUT</p>
                  <p className="text-white/80">Degree | B.Tech | B.Pharmacy | MBA | Any Graduate</p>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="mt-4 text-sm text-yellow-300 flex items-center"
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Check your eligibility
                </motion.div>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection variants={slideInLeft}>
              <motion.div 
                className={`bg-gradient-to-br ${secondaryGradient} rounded-xl p-6 text-white shadow-lg cursor-pointer group`}
                whileHover={{ y: -5 }}
                onClick={() => setShowEnrollModal(true)}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-white/20 rounded-lg mr-3">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Placements</h3>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {['Banking', 'Sales', 'Insurance', 'Finance'].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center text-sm"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
                <div className="text-sm text-white/90">100% Placement Assistance</div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="mt-3 text-sm text-white/80 flex items-center"
                >
                  <Award className="h-4 w-4 mr-1" />
                  View placement stats
                </motion.div>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection variants={slideInLeft}>
              <motion.div 
                className={`bg-gradient-to-br ${accentGradient} rounded-xl p-6 text-white shadow-lg cursor-pointer`}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <Globe className="mr-2 h-5 w-5" />
                  Quick Info
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                    <Mail className="h-5 w-5 text-white mr-3" />
                    <span>lohssoftwaresolutions.com</span>
                  </div>
                  <div className="flex items-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                    <MapPin className="h-5 w-5 text-white mr-3" />
                    <span>Andhrapradesh, India</span>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection variants={slideInLeft}>
              <motion.div 
                className={`bg-gradient-to-r ${primaryGradient} rounded-xl p-6 text-white shadow-lg cursor-pointer`}
                whileHover={{ scale: 1.02 }}
                onClick={() => setShowEnrollModal(true)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Ready to Enroll?</h3>
                    <p className="text-sm text-white/80">Get 20% early bird discount</p>
                  </div>
                  <div className="p-3 bg-white/20 rounded-full">
                    <BookMarked className="h-6 w-6" />
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="mt-4 w-full bg-white text-blue-600 py-2 rounded-lg font-bold hover:shadow-lg transition-all"
                >
                  Enroll Now →
                </motion.button>
              </motion.div>
            </AnimatedSection>
          </div>

          {/* Right Column - Enquiry Form - OPTIMIZED */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-[#1E2A3A] backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-700"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6 flex items-center">
                <div className={`p-3 bg-gradient-to-r ${primaryGradient} rounded-xl mr-3`}>
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <span className="text-white">
                  Enquiry Form
                </span>
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                      <User className="h-4 w-4 mr-1 text-blue-400" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-[#0B1120] border-2 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                        formErrors.name ? 'border-red-500' : 'border-gray-600 hover:border-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="Enter your name"
                    />
                    {formErrors.name && (
                      <p className="text-red-400 text-xs mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                      <Mail className="h-4 w-4 mr-1 text-blue-400" />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-[#0B1120] border-2 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                        formErrors.email ? 'border-red-500' : 'border-gray-600 hover:border-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="Enter your email"
                    />
                    {formErrors.email && (
                      <p className="text-red-400 text-xs mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                    <Phone className="h-4 w-4 mr-1 text-blue-400" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-[#0B1120] border-2 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all ${
                      formErrors.phone ? 'border-red-500' : 'border-gray-600 hover:border-blue-500 focus:border-blue-500'
                    }`}
                    placeholder="Enter your 10-digit phone number"
                  />
                  {formErrors.phone && (
                    <p className="text-red-400 text-xs mt-1">{formErrors.phone}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Qualification */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                      <GraduationCap className="h-4 w-4 mr-1 text-blue-400" />
                      Qualification
                    </label>
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#0B1120] border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white hover:border-blue-500 transition-all"
                    >
                      <option value="">Select Qualification</option>
                      <option value="Degree">Degree</option>
                      <option value="B.Tech">B.Tech</option>
                      <option value="B.Pharmacy">B.Pharmacy</option>
                      <option value="MBA">MBA</option>
                      <option value="Any Graduate">Any Graduate</option>
                    </select>
                  </div>

                  {/* Passed Out Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-blue-400" />
                      Passed Out Year
                    </label>
                    <select
                      name="passedOut"
                      value={formData.passedOut}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#0B1120] border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white hover:border-blue-500 transition-all"
                    >
                      <option value="">Select Year</option>
                      <option value="2022">2022</option>
                      <option value="2023">2023</option>
                      <option value="2024">2024</option>
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                    </select>
                  </div>
                </div>

                {/* Interested Course */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                    <BookOpen className="h-4 w-4 mr-1 text-blue-400" />
                    Interested Course
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#0B1120] border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white hover:border-blue-500 transition-all"
                  >
                    <option value="">Select Course</option>
                    {courses.map((course, idx) => (
                      <option key={idx} value={course}>{course}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                    <MessageSquare className="h-4 w-4 mr-1 text-blue-400" />
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 bg-[#0B1120] border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 hover:border-blue-500 transition-all"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="bg-[#0B1120] p-4 rounded-lg border border-gray-700">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 rounded border-gray-600 bg-[#0B1120] text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300 leading-relaxed">
                      I agree to receive communications from LOHS Career Platform and consent to the processing of my personal data.
                    </span>
                  </label>
                  {formErrors.consent && (
                    <p className="text-red-400 text-xs mt-2">{formErrors.consent}</p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`bg-gradient-to-r ${primaryGradient} text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-blue-600/30 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Submit Enquiry
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowEnrollModal(true)}
                    className={`bg-gradient-to-r ${secondaryGradient} text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-blue-600/30 transition-all flex items-center justify-center`}
                  >
                    <BookMarked className="mr-2 h-5 w-5" />
                    Quick Enroll
                  </motion.button>
                </div>

                <p className="text-sm text-gray-400 text-center mt-4 border-t border-gray-800 pt-4">
                  🔒 Your information is safe with us. We'll respond within 24 hours.
                </p>
              </form>
            </motion.div>
          </div>
        </div>

        {/* FAQ Section */}
        <AnimatedSection variants={fadeInUp}>
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
                Frequently Asked Questions
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1E2A3A] backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer border border-gray-700 group"
                  onClick={() => setShowEnrollModal(true)}
                >
                  <h3 className="font-bold text-lg mb-2 flex items-center text-white group-hover:text-blue-400 transition-colors">
                    <div className={`p-2 bg-gradient-to-r ${primaryGradient} rounded-lg mr-3`}>
                      <Award className="h-4 w-4 text-white" />
                    </div>
                    {faq.question}
                  </h3>
                  <p className="text-gray-300 pl-12">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Social Proof */}
        <AnimatedSection variants={fadeInScale}>
          <motion.div 
            className="mt-16 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div className={`inline-flex items-center space-x-2 bg-gradient-to-r from-blue-900/30 to-purple-900/30 text-blue-400 px-6 py-3 rounded-full cursor-pointer border border-blue-800/50 backdrop-blur-sm`}
                 onClick={() => setShowEnrollModal(true)}>
              <Heart className="h-5 w-5 fill-current" />
              <span>Trusted by 5000+ students and 50+ MNCs</span>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Stats Banner */}
        <AnimatedSection variants={fadeInUp}>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`bg-gradient-to-br ${stat.gradient} rounded-xl p-4 text-center shadow-md cursor-pointer border border-white/10`}
                  onClick={() => setShowEnrollModal(true)}
                >
                  <Icon className="h-6 w-6 mx-auto mb-2 text-white" />
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Contact;