import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, Bot, Mic, Video, Headphones, Sparkles } from 'lucide-react';

// Import images (you'll need to add these to your assets folder)
// For now, we'll use emoji placeholders that will be replaced with actual images
const avatarImages = [
  {
    id: 1,
    emoji: '🤖',
    name: 'AI Instructor',
    description: 'Your personal AI avatar guide'
  },
  {
    id: 2,
    emoji: '👩‍🏫',
    name: 'Virtual Classroom',
    description: 'Interactive learning environment'
  },
  {
    id: 3,
    emoji: '🎓',
    name: 'Graduation',
    description: 'Celebrate your success'
  },
  {
    id: 4,
    emoji: '💻',
    name: 'Coding Session',
    description: 'Learn programming with AI'
  },
  {
    id: 5,
    emoji: '📊',
    name: 'Data Analysis',
    description: 'Master data science'
  },
  {
    id: 6,
    emoji: '🤝',
    name: 'Collaboration',
    description: 'Learn with peers'
  }
];

const AvatarDemoVideo = () => {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration] = useState('0:45'); // Shorter duration
  const [showControls, setShowControls] = useState(true);
  const [avatarMessage, setAvatarMessage] = useState("Welcome to AI Avatar Classes!");
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const animationRef = useRef();
  const lastTimeRef = useRef(0);
  const timeRef = useRef(0);
  
  // Canvas animation with images - INCREASED SPEED
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let lastTimestamp = 0;
    let frameCount = 0;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Load images (you'll replace these with actual image paths)
    const images = avatarImages.map((img, index) => {
      const image = new Image();
      // When you have actual images, replace these with your image paths
      // image.src = `/src/assets/images/avatar-${index + 1}.jpg`;
      return image;
    });

    // Avatar animation with images - FASTER
    const drawAvatar = (currentTime) => {
      if (!ctx) return;
      
      // Calculate delta time for smooth animation
      if (lastTimestamp) {
        const delta = Math.min((currentTime - lastTimestamp) / 16, 2);
        
        if (isPlaying) {
          // INCREASED SPEED - faster time progression
          let speedFactor = 0.05; // Increased from 0.02 (2.5x faster)
          
          // Still slow down near the end but not as much
          if (progress > 70) {
            speedFactor = 0.02; // Was 0.008, now 0.02 (2.5x faster at the end too)
          }
          
          timeRef.current += delta * speedFactor;
          
          // Update progress bar - FASTER
          frameCount++;
          if (frameCount % 2 === 0) { // Update more frequently
            setProgress(prev => {
              // FASTER progress increment
              let newProgress = prev + (delta * 0.15); // Was 0.04, now 0.15 (3.75x faster)
              
              // Change image based on progress - FASTER transitions
              const newIndex = Math.floor((newProgress / 100) * avatarImages.length);
              if (newIndex !== currentImageIndex && newIndex < avatarImages.length) {
                setCurrentImageIndex(newIndex);
                
                // Update message based on image
                switch(newIndex) {
                  case 0:
                    setAvatarMessage("Meet your AI avatar instructor!");
                    break;
                  case 1:
                    setAvatarMessage("Interactive virtual classrooms");
                    break;
                  case 2:
                    setAvatarMessage("Earn your certification");
                    break;
                  case 3:
                    setAvatarMessage("Hands-on coding sessions");
                    break;
                  case 4:
                    setAvatarMessage("Real-world data projects");
                    break;
                  case 5:
                    setAvatarMessage("Learn with peers worldwide");
                    break;
                  default:
                    setAvatarMessage("AI Avatar Classes - Coming Soon");
                }
              }
              
              // When reaching 100%, show coming soon and reset
              if (newProgress >= 100) {
                setShowComingSoon(true);
                setTimeout(() => {
                  setShowComingSoon(false);
                  setProgress(0);
                  timeRef.current = 0;
                  setCurrentImageIndex(0);
                  setAvatarMessage("Welcome to AI Avatar Classes!");
                }, 3000); // Slightly shorter pause
                return 100;
              }
              return newProgress;
            });
          }
        }
      }
      lastTimestamp = currentTime;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      if (progress > 90) {
        gradient.addColorStop(0, '#0f0f1a');
        gradient.addColorStop(0.5, '#0a0a14');
        gradient.addColorStop(1, '#050510');
      } else {
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(0.5, '#16213e');
        gradient.addColorStop(1, '#0f3460');
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated grid lines - FASTER
      ctx.strokeStyle = 'rgba(147, 51, 234, 0.2)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      const speed = progress > 70 ? 8 : 15; // Increased from 2/6 to 8/15 (much faster)
      const offset = (timeRef.current * speed) % gridSize;
      
      for (let i = -gridSize; i < canvas.width + gridSize; i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(i + offset, 0);
        ctx.lineTo(i + offset, canvas.height);
        ctx.stroke();
      }
      
      for (let i = -gridSize; i < canvas.height + gridSize; i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, i + offset);
        ctx.lineTo(canvas.width, i + offset);
        ctx.stroke();
      }

      // Main image container
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const imageSize = Math.min(canvas.width, canvas.height) * 0.4;
      const imageX = centerX - imageSize / 2;
      const imageY = centerY - imageSize / 2 - 20;

      // Image background glow
      ctx.shadowColor = '#8b5cf6';
      ctx.shadowBlur = progress > 90 ? 20 : 30;
      
      // Draw image placeholder with emoji
      ctx.fillStyle = 'rgba(139, 92, 246, 0.2)';
      ctx.beginPath();
      ctx.ellipse(centerX, centerY - 20, imageSize/2 + 10, imageSize/2 + 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw circular image background
      ctx.shadowBlur = progress > 90 ? 15 : 25;
      ctx.fillStyle = '#2C3E50';
      ctx.beginPath();
      ctx.ellipse(centerX, centerY - 20, imageSize/2, imageSize/2 - 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw emoji (replace with actual images when available)
      ctx.shadowBlur = 0;
      ctx.font = `${imageSize * 0.4}px Arial`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(avatarImages[currentImageIndex].emoji, centerX, centerY - 20);

      // Image title
      ctx.font = 'bold 24px Arial';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(avatarImages[currentImageIndex].name, centerX, centerY + imageSize/2 + 10);

      // Image description
      ctx.font = '16px Arial';
      ctx.fillStyle = '#a0a0a0';
      ctx.fillText(avatarImages[currentImageIndex].description, centerX, centerY + imageSize/2 + 40);

      // Floating particles - FASTER movement
      const particleCount = progress > 80 ? 12 : 20;
      for (let i = 0; i < particleCount; i++) {
        const particleSpeed = progress > 70 ? 0.3 : 0.5; // Increased from 0.1/0.2 to 0.3/0.5
        const x = (Math.sin(timeRef.current * particleSpeed + i) * 60 + i * 50) % canvas.width;
        const y = (Math.cos(timeRef.current * particleSpeed + i) * 50 + i * 40) % canvas.height;
        const size = 2 + Math.sin(timeRef.current * 2 + i) * 1;
        
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 51, 234, ${0.2 + Math.sin(timeRef.current * 2 + i) * 0.1})`;
        ctx.fill();
      }

      // Feature icons around the image - FASTER rotation
      const features = [
        { icon: '🎥', label: 'Video', angle: 0 },
        { icon: '🎙️', label: 'Audio', angle: 72 },
        { icon: '💬', label: 'Chat', angle: 144 },
        { icon: '📝', label: 'Notes', angle: 216 },
        { icon: '🤝', label: 'Share', angle: 288 },
      ];

      features.forEach((feature, i) => {
        const angle = (feature.angle + timeRef.current * 30) * Math.PI / 180; // Increased from 10 to 30
        const radius = imageSize * 0.7;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY - 20 + Math.sin(angle) * radius * 0.8;
        
        // Icon background
        ctx.shadowBlur = 10;
        ctx.fillStyle = 'rgba(44, 62, 80, 0.9)';
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();
        
        // Icon
        ctx.shadowBlur = 0;
        ctx.font = '20px Arial';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(feature.icon, x - 10, y + 8);
      });

      ctx.shadowBlur = 0;
    };

    const animate = (timestamp) => {
      drawAvatar(timestamp);
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, progress, currentImageIndex]);

  // Auto-hide controls
  useEffect(() => {
    let timeout;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mouseleave', () => setShowControls(true));
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', () => setShowControls(true));
      }
      clearTimeout(timeout);
    };
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);
  const handleFullscreen = () => {
    if (canvasRef.current && canvasRef.current.requestFullscreen) {
      canvasRef.current.requestFullscreen();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-purple-800/50 group">
      {/* Canvas Video */}
      <canvas
        ref={canvasRef}
        className="w-full aspect-video cursor-pointer"
        onClick={togglePlay}
      />

      {/* Avatar Message Bubble */}
      <AnimatePresence>
        {showControls && !showComingSoon && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-6 left-6 max-w-md"
          >
            <div className="bg-[#2C3E50] rounded-2xl p-4 shadow-xl border border-purple-800/50">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm">{avatarMessage}</p>
                  <p className="text-xs text-purple-300 mt-1">AI Avatar Instructor • Live</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Counter */}
      {!showComingSoon && (
        <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm flex items-center space-x-2">
          <span className="text-purple-400">{currentImageIndex + 1}</span>
          <span className="text-gray-400">/</span>
          <span>{avatarImages.length}</span>
        </div>
      )}

      {/* Coming Soon Overlay */}
      <AnimatePresence>
        {showComingSoon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-10"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }} // Faster rotation
                className="w-40 h-40 mx-auto mb-8 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <Bot className="h-16 w-16 text-white" />
                </div>
              </motion.div>
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }} // Shorter delay
                className="text-5xl md:text-7xl font-bold text-white mb-4"
              >
                Coming Soon
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }} // Shorter delay
                className="text-2xl text-purple-300 mb-8"
              >
                AI Avatar Classes • 2026
              </motion.p>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }} // Shorter delay
                className="flex justify-center space-x-3"
              >
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse" style={{ animationDelay: "0.15s" }} />
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0.3s" }} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Controls */}
      <AnimatePresence>
        {showControls && !showComingSoon && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4"
          >
            {/* Progress Bar */}
            <div className="relative mb-2">
              <div className="h-1 bg-gray-600 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(parseFloat(e.target.value))}
                className="absolute top-0 left-0 w-full h-1 opacity-0 cursor-pointer"
              />
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={togglePlay}
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <button className="text-white hover:text-purple-400 transition-colors">
                  <SkipBack className="h-5 w-5" />
                </button>
                <button className="text-white hover:text-purple-400 transition-colors">
                  <SkipForward className="h-5 w-5" />
                </button>
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                <span className="text-white text-sm">
                  {formatTime(progress * 0.45)} / {duration}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <button className="text-white hover:text-purple-400 transition-colors">
                  <Mic className="h-5 w-5" />
                </button>
                <button className="text-white hover:text-purple-400 transition-colors">
                  <Video className="h-5 w-5" />
                </button>
                <button className="text-white hover:text-purple-400 transition-colors">
                  <Headphones className="h-5 w-5" />
                </button>
                <button
                  onClick={handleFullscreen}
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  <Maximize className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Feature Indicators */}
            <div className="mt-3 flex items-center space-x-4 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400">AI Active</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                <span className="text-blue-400">Recording</span>
              </div>
              <div className="flex items-center space-x-1">
                <Sparkles className="h-3 w-3 text-yellow-400 animate-pulse" />
                <span className="text-purple-300">Interactive Session</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AvatarDemoVideo;