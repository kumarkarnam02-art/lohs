import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import HeroSection from "../components/HeroSection";
import { coursesData } from "../data/coursesData";
import {
  // Basic icons that definitely exist
  Phone,
  Award,
  Users,
  Briefcase,
  GraduationCap,
  TrendingUp,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Star,
  Clock,
  Zap,
  Shield,
  Brain,
  Code,
  BarChart,
  Database,
  MessageSquare,
  Target,
  Compass,
  Rocket,
  Heart,
  ChevronRight,
  ChevronLeft,
  Bot,
  Video,
  Globe,
  PlayCircle,
  Laptop,
  CalendarDays,
  Monitor,
  BookOpen,
  Eye,
  MoveRight,
  Bell,
  Building2,
  Trophy,
  Crown,
  Diamond,
  Puzzle,
  Lightbulb,
  Network,
  Medal,
  Gem,
  Coffee,
  Wifi,
  Camera,
  Headphones,
  Smartphone,
  Volume2,
  Layers,
  LineChart,
  Cpu,
  Cloud,
  Palette,
  Printer,
  Radio,
  Satellite,
  Scan,
  Scissors,
  Server,
  Settings,
  Share2,
  Ship,
  ShoppingBag,
  ShoppingCart,
  Shovel,
  ShowerHead,
  Siren,
  Slack,
  Sliders,
  Smile,
  Snowflake,
  Sofa,
  Speaker,
  Split,
  SprayCan,
  Sprout,
  Square,
  Stamp,
  Star as StarIcon,
  Stethoscope,
  StickyNote,
  Store,
  Strikethrough,
  Subscript,
  Sun,
  Sunrise,
  Sunset,
  SwatchBook,
  SwitchCamera,
  Sword,
  Syringe,
  Table,
  Tablet,
  Tags,
  Target as TargetIcon,
  Telescope,
  Tent,
  Terminal,
  TestTube,
  Text,
  Theater,
  Thermometer,
  ThumbsDown,
  ThumbsUp,
  Ticket,
  Timer,
  ToggleLeft,
  ToggleRight,
  Tornado,
  TowerControl,
  ToyBrick,
  Tractor,
  TrafficCone,
  Train,
  Trash,
  TreeDeciduous,
  TreePine,
  Trees,
  Trello,
  TrendingDown,
  Triangle,
  Truck,
  Tv,
  Twitch,
  Twitter,
  Type,
  Umbrella,
  Underline,
  Undo,
  Ungroup,
  University,
  Unlink,
  Unlock,
  Upload,
  Usb,
  User,
  UserCheck,
  UserCog,
  UserMinus,
  UserPen,
  UserPlus,
  UserRound,
  UserX,
  Utensils,
  Vault,
  Vegan,
  VenetianMask,
  Verified,
  Vibrate,
  Video as VideoIcon,
  Videotape,
  View,
  Voicemail,
  Volume,
  Volume1,
  VolumeX,
  Vote,
  Wallet,
  Wallpaper,
  Wand,
  Warehouse,
  WashingMachine,
  Watch,
  Waves,
  Waypoints,
  Webcam,
  Webhook,
  Weight,
  Wheat,
  WholeWord,
  Wind,
  Wine,
  Wrench,
  X,
  Youtube,
  ZoomIn,
  ZoomOut,
  
  // These are the ones we'll use for the companies
  Users as UsersIcon,
  Shield as ShieldIcon,
  Zap as ZapIcon,
  Filter as FilterIcon,
  MoveRight as MoveRightIcon,
  PlayCircle as PlayCircleIcon,
  Headphones as HeadphonesIcon,
  Volume2 as Volume2Icon,
  LineChart as LineChartIcon,
  Cpu as CpuIcon,
  Database as DatabaseIcon,
  Globe as GlobeIcon,
  Code as CodeIcon,
  GraduationCap as GraduationCapIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  Menu as MenuIcon,
  MessageSquare as MessageSquareIcon,
  Monitor as MonitorIcon,
  Phone as PhoneIcon,
  Settings as SettingsIcon,
  Share2 as Share2Icon,
  Smartphone as SmartphoneIcon,
  Sun as SunIcon,
  Target as TargetIcon2,
  ThumbsUp as ThumbsUpIcon,
  TrendingUp as TrendingUpIcon,
  Trophy as TrophyIcon,
  Users as UsersIcon2,
  Wifi as WifiIcon,
  Zap as ZapIcon2
} from "lucide-react";

// Company logos
const companyLogos = {
  Infosys: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  Capgemini: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8lnTurou1j_kpPY5_YdXcE6h34mXc0bd-LGB2ftDnT3QMNXumLCIMcRU&s",
  Accenture: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
  Wipro: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
  Cognizant: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmBEDOLX18xav178fIzmD-oxmaR_D7GHwOag&s",
  TCS: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
  "HCL Tech": "https://e7.pngegg.com/pngimages/686/176/png-clipart-logo-hcl-technologies-organization-design-brand-design-blue-text.png",
  Mahindra: "https://download.logo.wine/logo/Tech_Mahindra/Tech_Mahindra-Logo.wine.png",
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
  VMware: "https://upload.wikimedia.org/wikipedia/commons/9/9a/VMware_logo.svg"
};

// Avatar Classes Carousel Data
const avatarClassesData = [
  {
    id: 1,
    title: "AI-Powered Avatar Instructor",
    description: "Learn from our advanced AI avatar instructors that adapt to your learning style",
    icon: Bot,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    features: ["24/7 Availability", "Personalized Feedback", "Interactive Sessions"],
    comingDate: "June 2026"
  },
  {
    id: 2,
    title: "Virtual Reality Classroom",
    description: "Experience immersive learning in our VR-enabled avatar classrooms",
    icon: Video,
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    features: ["3D Interactive", "Real-time Collaboration", "Virtual Labs"],
    comingDate: "July 2026"
  },
  {
    id: 3,
    title: "AI Mentor Avatars",
    description: "Get 1-on-1 mentorship from specialized AI avatars for each subject",
    icon: Brain,
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    features: ["Subject Experts", "Progress Tracking", "Doubt Resolution"],
    comingDate: "August 2026"
  },
  {
    id: 4,
    title: "Multi-Language Avatar Support",
    description: "Learn in your preferred language with our multilingual avatar instructors",
    icon: Globe,
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    features: ["10+ Languages", "Real-time Translation", "Regional Accent Support"],
    comingDate: "September 2026"
  },
  {
    id: 5,
    title: "Interactive Code Avatar",
    description: "Code alongside our programming avatar that reviews and suggests improvements",
    icon: Code,
    color: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    features: ["Live Coding", "Code Review", "Debugging Help"],
    comingDate: "October 2026"
  },
  {
    id: 6,
    title: "Avatar Study Groups",
    description: "Join avatar-led study groups for collaborative learning experiences",
    icon: Users,
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    features: ["Peer Learning", "Group Projects", "Discussion Forums"],
    comingDate: "November 2026"
  }
];

const Home = () => {
  // AI Course Suggestion State
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [userSkills, setUserSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [qualification, setQualification] = useState("");
  const [interestedField, setInterestedField] = useState("");
  const [suggestedCourses, setSuggestedCourses] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  // Avatar Carousel State
  const [currentAvatarIndex, setCurrentAvatarIndex] = useState(0);
  const [avatarDirection, setAvatarDirection] = useState(0);

  const placementCategories = ["Banking", "Sales", "Insurance", "Finance"];
  
  // 20+ Companies List
  const companies = [
    "Infosys",
    "Capgemini",
    "Accenture",
    "Wipro",
    "Cognizant",
    "TCS",
    "HCL Tech",
    "Mahindra",
    "Microsoft",
    "Google",
    "Amazon",
    "Meta",
    "IBM",
    "Oracle",
    "Salesforce",
    "Adobe",
    "Dell",
    "HP",
    "Cisco",
    "Intel",
    "SAP",
    "VMware"
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: "100% Placement Assistance",
      color: "green",
    },
    {
      icon: Zap,
      title: "Live Real-time Projects",
      color: "yellow",
    },
    {
      icon: Star,
      title: "Resume & Interview Preparation",
      color: "purple",
    },
    {
      icon: Users,
      title: "Mock Interviews",
      color: "blue",
    },
    {
      icon: Award,
      title: "Industry Expert Trainers",
      color: "orange",
    },
    {
      icon: Shield,
      title: "Certification Support",
      color: "red",
    },
  ];

  const stats = [
    { icon: Award, value: "100%", label: "Placement Support" },
    { icon: Users, value: "5000+", label: "Students Trained" },
    { icon: TrendingUp, value: "8+ Years", label: "Industry Experience" },
    { icon: Sparkles, value: "50+", label: "MNC Partners" },
  ];

  // AI Course Suggestion Logic
  const analyzeSkills = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const suggestions = [];
      const skills = userSkills.toLowerCase();
      const field = interestedField.toLowerCase();

      if (skills.includes("python") || skills.includes("data") || field.includes("data")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Data Science with Python"),
          matchScore: 95,
          reasons: ["Python skills detected", "Data science background", "High industry demand"]
        });
      }
      
      if (skills.includes("sql") || skills.includes("database") || field.includes("analytics")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Power BI + SQL + DAX"),
          matchScore: 92,
          reasons: ["SQL expertise", "Analytics interest", "Business intelligence path"]
        });
      }
      
      if (skills.includes("statistics") || skills.includes("r") || field.includes("research")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Data Science with R"),
          matchScore: 88,
          reasons: ["Statistical background", "R programming", "Research orientation"]
        });
      }
      
      if (skills.includes("visualization") || skills.includes("dashboard") || field.includes("bi")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Tableau + SQL"),
          matchScore: 90,
          reasons: ["Visualization skills", "Dashboard interest", "BI tools experience"]
        });
      }
      
      if (skills.includes("big data") || skills.includes("hadoop") || field.includes("bigdata")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Big Data (Hadoop)"),
          matchScore: 94,
          reasons: ["Big data interest", "Scalable systems", "Data engineering path"]
        });
      }
      
      if (skills.includes("clinical") || skills.includes("healthcare") || field.includes("pharma")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Clinical SAS Programming"),
          matchScore: 96,
          reasons: ["Healthcare background", "Clinical data", "Pharma industry"]
        });
      }
      
      if (skills.includes("banking") || skills.includes("finance") || skills.includes("risk")) {
        suggestions.push({
          ...coursesData.find(c => c.title === "Credit Risk Modeling"),
          matchScore: 93,
          reasons: ["Finance background", "Risk analysis", "Banking sector"]
        });
      }

      const topSuggestions = suggestions
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);

      setSuggestedCourses(topSuggestions);
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  const resetAIAssistant = () => {
    setUserSkills("");
    setExperience("");
    setQualification("");
    setInterestedField("");
    setSuggestedCourses([]);
    setShowResults(false);
  };

  // Avatar Carousel Navigation
  const nextAvatar = () => {
    setAvatarDirection(1);
    setCurrentAvatarIndex((prev) => (prev + 1) % avatarClassesData.length);
  };

  const prevAvatar = () => {
    setAvatarDirection(-1);
    setCurrentAvatarIndex((prev) => (prev - 1 + avatarClassesData.length) % avatarClassesData.length);
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const fadeInScale = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  };

  // Custom hook for scroll animations
  const AnimatedSection = ({ children, className = "" }) => {
    const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.1,
    });

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeInUp}
        className={className}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <div className="bg-white overflow-hidden">
      <HeroSection />

      {/* Website Goal Explanation Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Your Gateway to <span className="text-yellow-300">Dream Career</span>
              </h2>
              <p className="text-xl mb-6 text-white/90">
                LOHS Software Solutions is a premier career platform dedicated to bridging the gap between academic learning and industry requirements.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <Target className="h-5 w-5 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Our Mission</h3>
                    <p className="text-white/80">To provide 100% training and placement assistance in top MNC companies through industry-aligned curriculum.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <Eye className="h-5 w-5 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Our Vision</h3>
                    <p className="text-white/80">To become India's most trusted career development platform with 5000+ successful placements by 2026.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <Rocket className="h-5 w-5 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Our Approach</h3>
                    <p className="text-white/80">AI-powered course recommendations, avatar classes, and personalized mentorship for every student.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-yellow-300">100%</div>
                    <div className="text-sm">Placement Rate</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-yellow-300">50+</div>
                    <div className="text-sm">MNC Partners</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-yellow-300">8+</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-yellow-300">5000+</div>
                    <div className="text-sm">Students Placed</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Assistant Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowAIAssistant(true)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all group"
      >
        <Brain className="h-6 w-6 group-hover:animate-pulse" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
      </motion.button>

      {/* AI Assistant Modal */}
      <AnimatePresence>
        {showAIAssistant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAIAssistant(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* AI Assistant Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Brain className="h-8 w-8" />
                    <h3 className="text-2xl font-bold">AI Course Assistant</h3>
                  </div>
                  <button
                    onClick={() => setShowAIAssistant(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-white/90">
                  Tell me about your skills and interests, and I'll recommend the perfect course for you!
                </p>
              </div>

              <div className="p-6">
                {!showResults ? (
                  <form onSubmit={(e) => { e.preventDefault(); analyzeSkills(); }}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        What are your current skills? *
                      </label>
                      <textarea
                        value={userSkills}
                        onChange={(e) => setUserSkills(e.target.value)}
                        placeholder="e.g., Python, SQL, Statistics, Excel, Communication..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        rows="3"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Experience Level
                      </label>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select experience level</option>
                        <option value="fresher">Fresher (0-1 years)</option>
                        <option value="junior">Junior (1-3 years)</option>
                        <option value="mid">Mid-level (3-6 years)</option>
                        <option value="senior">Senior (6+ years)</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Qualification
                      </label>
                      <select
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select qualification</option>
                        <option value="btech">B.Tech/B.E.</option>
                        <option value="bsc">B.Sc</option>
                        <option value="mca">MCA</option>
                        <option value="mba">MBA</option>
                        <option value="bpharm">B.Pharmacy</option>
                        <option value="other">Any Graduate</option>
                      </select>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Field you're interested in
                      </label>
                      <select
                        value={interestedField}
                        onChange={(e) => setInterestedField(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select field</option>
                        <option value="data">Data Science/Analytics</option>
                        <option value="bi">Business Intelligence</option>
                        <option value="bigdata">Big Data</option>
                        <option value="clinical">Clinical Research</option>
                        <option value="banking">Banking/Finance</option>
                        <option value="insurance">Insurance</option>
                      </select>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isAnalyzing || !userSkills}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {isAnalyzing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-3"
                          />
                          Analyzing your profile...
                        </>
                      ) : (
                        <>
                          <Brain className="mr-2 h-5 w-5" />
                          Analyze & Suggest Courses
                        </>
                      )}
                    </motion.button>
                  </form>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-2">
                        <Target className="h-6 w-6 text-green-600" />
                        <h4 className="text-xl font-bold text-gray-800">Recommended for You</h4>
                      </div>
                      <button
                        onClick={resetAIAssistant}
                        className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
                      >
                        Start Over
                      </button>
                    </div>

                    <div className="space-y-4">
                      {suggestedCourses.map((course, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200 hover:shadow-lg transition-all"
                        >
                          <div className="flex items-start space-x-4">
                            <div className="text-4xl">{course.icon}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-bold text-lg text-gray-800">{course.title}</h5>
                                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                                  {course.matchScore}% Match
                                </div>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{course.description}</p>
                              <div className="mb-2">
                                <p className="text-xs font-semibold text-gray-500 mb-1">Why this suits you:</p>
                                <div className="flex flex-wrap gap-2">
                                  {course.reasons.map((reason, i) => (
                                    <span key={i} className="px-2 py-1 bg-white text-xs rounded-full border border-blue-200">
                                      ✓ {reason}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center text-sm text-gray-500">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {course.duration}
                                </div>
                                <Link
                                  to="/courses"
                                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center"
                                >
                                  Enroll Now
                                  <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-2 text-blue-700 mb-2">
                        <Compass className="h-5 w-5" />
                        <p className="font-semibold">Your Career Path</p>
                      </div>
                      <p className="text-sm text-gray-600">
                        Based on your profile, we recommend starting with our comprehensive course bundle. 
                        All courses include 100% placement assistance and industry-recognized certification.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  🤖 AI-powered recommendations based on 5000+ successful placements
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Avatar Classes Coming Soon Carousel Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="inline-block mb-4"
              >
                <div className="relative">
                  <Bot className="h-16 w-16 text-blue-600 mx-auto" />
                  <motion.div
                    className="absolute inset-0 border-4 border-blue-200 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
                Avatar <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Classes</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Experience the future of learning with our AI-powered avatar instructors
              </p>
            </div>
          </AnimatedSection>

          {/* Coming Soon Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full shadow-lg">
              <Sparkles className="h-5 w-5" />
              <span className="font-bold text-lg">Coming Soon - 2026</span>
              <Sparkles className="h-5 w-5" />
            </div>
          </motion.div>

          {/* Avatar Carousel */}
          <div className="relative max-w-4xl mx-auto">
            {/* Main Carousel Card */}
            <AnimatePresence mode="wait" custom={avatarDirection}>
              <motion.div
                key={currentAvatarIndex}
                custom={avatarDirection}
                initial={{ opacity: 0, x: avatarDirection > 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: avatarDirection > 0 ? -100 : 100 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
              >
                <div className={`h-2 bg-gradient-to-r ${avatarClassesData[currentAvatarIndex].color}`} />
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${avatarClassesData[currentAvatarIndex].color} bg-opacity-10`}>
                      {React.createElement(avatarClassesData[currentAvatarIndex].icon, {
                        className: `h-12 w-12 text-transparent bg-clip-text bg-gradient-to-r ${avatarClassesData[currentAvatarIndex].color}`
                      })}
                    </div>
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {avatarClassesData[currentAvatarIndex].comingDate}
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-gray-800 mb-3">
                    {avatarClassesData[currentAvatarIndex].title}
                  </h3>
                  
                  <p className="text-lg text-gray-600 mb-6">
                    {avatarClassesData[currentAvatarIndex].description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {avatarClassesData[currentAvatarIndex].features.map((feature, idx) => (
                      <div key={idx} className="text-center">
                        <div className="bg-blue-50 rounded-lg p-2 mb-2">
                          <CheckCircle className="h-5 w-5 text-blue-600 mx-auto" />
                        </div>
                        <p className="text-xs font-medium text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group">
                    Get Notified When Launched
                    <Bell className="ml-2 h-4 w-4 group-hover:animate-pulse" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevAvatar}
              className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all border border-gray-200 group"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600 group-hover:text-blue-600" />
            </button>
            <button
              onClick={nextAvatar}
              className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all border border-gray-200 group"
            >
              <ChevronRight className="h-6 w-6 text-gray-600 group-hover:text-blue-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {avatarClassesData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAvatarDirection(idx > currentAvatarIndex ? 1 : -1);
                    setCurrentAvatarIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentAvatarIndex
                      ? 'w-8 bg-gradient-to-r from-blue-600 to-blue-700'
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {avatarClassesData.slice(0, 3).map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-gray-200"
                >
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${item.color} bg-opacity-10 flex items-center justify-center`}>
                    <Icon className={`h-8 w-8 text-transparent bg-clip-text bg-gradient-to-r ${item.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-14 bg-gradient-to-r from-blue-600 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: Math.random() * 10 + 5,
                height: Math.random() * 10 + 5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300" />
                  <Icon className="mx-auto h-12 w-12 mb-3 text-yellow-300" />
                  <motion.h3 className="text-3xl font-bold">{stat.value}</motion.h3>
                  <p className="text-white/90">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Partner Companies - 20+ Companies */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
              Our <span className="text-blue-600">Hiring Partners</span>
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              We have tie-ups with 20+ leading MNC companies for 100% placement assistance
            </p>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {companies.map((company, idx) => (
              <motion.a
                key={idx}
                href={`https://www.${company.toLowerCase().replace(' ', '')}.com`}
                target="_blank"
                rel="noopener noreferrer"
                variants={scaleIn}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group bg-white rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-400 cursor-pointer"
              >
                <div className="h-16 flex items-center justify-center mb-2">
                  <img
                    src={companyLogos[company]}
                    alt={company}
                    className="max-h-full max-w-full object-contain filter group-hover:brightness-110 transition-all"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://via.placeholder.com/100x50?text=${company}`;
                    }}
                  />
                </div>
                <h3 className="font-medium text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                  {company}
                </h3>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <span className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Trusted by 20+ MNCs worldwide</span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <AnimatedSection className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">
              Popular <span className="text-blue-600">Courses</span>
            </h2>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/courses"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
              >
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {coursesData.slice(0, 4).map((course, index) => (
              <motion.div
                key={course.id}
                variants={fadeInUp}
                whileHover={{ 
                  y: -15,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border-t-4 border-blue-600 cursor-pointer group"
              >
                <motion.span
                  className="text-4xl block mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {course.icon}
                </motion.span>
                <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors text-gray-800">
                  {course.title}
                </h3>
                <motion.p 
                  className="text-gray-600 text-sm mb-3 flex items-center"
                  whileHover={{ x: 5 }}
                >
                  <Clock className="h-4 w-4 mr-1 text-blue-600" />
                  {course.duration}
                </motion.p>

                <motion.div 
                  className="flex items-center text-green-600 text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Placement Support Included
                </motion.div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-xs text-gray-500">
                  <span>⭐ 4.8 (2.5k reviews)</span>
                  <span>📊 {course.companies?.length || 8}+ hirings</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <button
              onClick={() => setShowAIAssistant(true)}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transition-all group"
            >
              <Brain className="h-5 w-5 group-hover:animate-pulse" />
              <span>Get AI-Powered Course Recommendations</span>
              <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Placement Categories */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Placement <span className="text-blue-600">Domains</span>
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {placementCategories.map((category, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center hover:shadow-xl transition-all border border-gray-200">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.4 }}
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center"
                  >
                    <Briefcase className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{category} Sector</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {category === "Banking" && "Risk analysis, credit modeling, financial analytics"}
                    {category === "Sales" && "Business development, account management, CRM"}
                    {category === "Insurance" && "Underwriting, claims analysis, actuarial science"}
                    {category === "Finance" && "Financial planning, investment banking, auditing"}
                  </p>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="text-blue-600 font-semibold text-sm"
                  >
                    View Openings →
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Banking", value: "500+", icon: Briefcase },
              { label: "Sales", value: "300+", icon: TrendingUp },
              { label: "Insurance", value: "400+", icon: Shield },
              { label: "Finance", value: "600+", icon: Award }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-50 rounded-lg p-4 text-center border border-gray-200"
                >
                  <Icon className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                  <div className="text-2xl font-bold text-gray-800">{item.value}</div>
                  <div className="text-sm text-gray-600">{item.label} Jobs</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-white opacity-5"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <div className="container-custom relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose <span className="text-yellow-300">Us?</span>
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {benefits.map((item, index) => {
              const Icon = item.icon;
              const colors = {
                green: "from-green-500 to-green-600",
                yellow: "from-yellow-500 to-yellow-600",
                purple: "from-purple-500 to-purple-600",
                blue: "from-blue-500 to-blue-600",
                orange: "from-orange-500 to-orange-600",
                red: "from-red-500 to-red-600",
              };
              
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ 
                    scale: 1.05,
                    x: 10,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-6 flex items-center space-x-4 hover:bg-opacity-20 transition cursor-pointer group"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.4 }}
                    className={`p-2 rounded-lg bg-gradient-to-r ${colors[item.color]} bg-opacity-20`}
                  >
                    <Icon className="text-yellow-300" />
                  </motion.div>
                  <span className="font-medium group-hover:translate-x-2 transition-transform">
                    {item.title}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-16 bg-gray-50 text-center relative overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-200 rounded-full"
            style={{
              width: 100 + i * 50,
              height: 100 + i * 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.1,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            viewport={{ once: true }}
          >
            <GraduationCap className="h-16 w-16 mx-auto text-blue-600 mb-6" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold mb-4 text-gray-800"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block"
            >
              2022
            </motion.span>
            {" to "}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              className="inline-block"
            >
              2026
            </motion.span>
            {" Passout Candidates Eligible"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600"
          >
            Degree | B.Tech | B.Pharmacy | MBA | Any Graduate
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full"
          >
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm font-medium">Check your eligibility in 2 minutes</span>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="max-w-xl mx-auto bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-white opacity-10 rounded-full"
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
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Phone className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
            </motion.div>

            <h2 className="text-2xl font-bold mb-3">
              Start Your Career Journey Today!
            </h2>

            <motion.a
              href="tel:+919573344275"
              className="text-3xl font-bold hover:scale-105 inline-block transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              +91 95733 44275
            </motion.a>

            <motion.p 
              className="mt-4 text-sm"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Call Now for Free Career Counseling
            </motion.p>

            <motion.div
              className="mt-6 text-xs opacity-75"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ⚡ Limited seats available for 2026 batch
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;