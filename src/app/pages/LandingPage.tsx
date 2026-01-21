import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/app/components/ui/button';
import { Sparkles, Users, Store, Search, TrendingUp, Shield, MapPin } from 'lucide-react';
import { usePortal } from '@/app/contexts/PortalContext';
import { useAuth } from '@/app/contexts/AuthContext';

// South African flag colors
const SA_COLORS = {
  green: '#007749',
  yellow: '#FFB81C',
  red: '#DE3831',
  blue: '#002395',
  white: '#FFFFFF',
  black: '#000000',
};

// Testimonials data
const testimonials = [
  {
    quote: "Rainbow Directory helped my spaza shop reach customers I never knew existed!",
    author: "Thabo M.",
    location: "Soweto, Gauteng",
    business: "Thabo's Corner Shop"
  },
  {
    quote: "Finding local artisans in Cape Town has never been easier. Proudly South African!",
    author: "Sarah v.D.",
    location: "Cape Town, Western Cape",
    business: "Customer"
  },
  {
    quote: "My restaurant's visibility increased by 300% in just two months.",
    author: "Priya N.",
    location: "Durban, KwaZulu-Natal",
    business: "Durban Spice Kitchen"
  },
  {
    quote: "The best platform for connecting with local businesses in Pretoria!",
    author: "Sipho K.",
    location: "Pretoria, Gauteng",
    business: "Customer"
  },
];

// Particle component for background effect
function ParticleField() {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    duration: number;
    delay: number;
  }>>([]);

  useEffect(() => {
    const colors = ['#ff00ff', '#00ffff', '#007749', '#FFB81C', '#bf00ff'];
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// South African Flag Component
function SAFlag({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded ${className}`}>
      {/* Red stripe */}
      <div className="absolute top-0 left-0 w-full h-[33.33%]" style={{ backgroundColor: SA_COLORS.red }} />
      {/* White stripe */}
      <div className="absolute top-[33.33%] left-0 w-full h-[33.33%]" style={{ backgroundColor: SA_COLORS.white }} />
      {/* Blue stripe */}
      <div className="absolute bottom-0 left-0 w-full h-[33.33%]" style={{ backgroundColor: SA_COLORS.blue }} />
      {/* Green Y */}
      <div
        className="absolute left-0 top-0 h-full"
        style={{
          width: '40%',
          background: `linear-gradient(to right, ${SA_COLORS.black} 0%, ${SA_COLORS.green} 30%, ${SA_COLORS.yellow} 100%)`,
          clipPath: 'polygon(0 0, 70% 50%, 0 100%)',
        }}
      />
    </div>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const { setPortalType } = usePortal();
  const { isAuthenticated } = useAuth();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCustomerClick = () => {
    setPortalType('customer');
    navigate('/customer');
  };

  const handleEntrepreneurClick = () => {
    setPortalType('entrepreneur');
    if (isAuthenticated) {
      navigate('/entrepreneur');
    } else {
      navigate('/auth/login');
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900">
      {/* Particle Background */}
      <ParticleField />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-gray-900/50 pointer-events-none" />

      {/* South African Map Silhouette - Subtle Background */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.03 }}
        transition={{ duration: 2 }}
      >
        <svg viewBox="0 0 100 100" className="w-[80%] h-[80%]" fill="white">
          <path d="M20,50 Q30,30 50,35 T80,50 Q70,70 50,75 T20,50 Z" />
        </svg>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:py-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Rotating SA Flag Icon */}
        <motion.div
          className="mb-6 sm:mb-8"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <SAFlag className="w-14 h-10 sm:w-16 sm:h-12 shadow-lg" />
        </motion.div>

        {/* Header with Neon Glow */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-center mb-4 sm:mb-6 relative px-4"
          variants={itemVariants}
        >
          <motion.span
            className="bg-gradient-to-r from-[#ff00ff] via-white to-[#00ffff] bg-clip-text text-transparent"
            animate={{
              filter: [
                'drop-shadow(0 0 10px rgba(255, 0, 255, 0.5))',
                'drop-shadow(0 0 20px rgba(0, 255, 255, 0.8))',
                'drop-shadow(0 0 10px rgba(255, 0, 255, 0.5))',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Get Started Now!
          </motion.span>
          <span className="ml-2 sm:ml-3">🇿🇦</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-center text-gray-300 mb-3 sm:mb-4 max-w-2xl px-4"
          variants={itemVariants}
        >
          Discover and Support South Africa's Vibrant Local Economy
        </motion.p>

        {/* Sub-tagline */}
        <motion.p
          className="text-base sm:text-lg text-center text-gray-400 mb-8 sm:mb-12 max-w-xl px-4"
          variants={itemVariants}
        >
          Connecting You to Local Gems in Johannesburg, Cape Town, Durban, and Beyond
        </motion.p>

        {/* Selection Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-12 sm:mb-16 w-full max-w-lg px-4"
          variants={itemVariants}
        >
          {/* Customer Button */}
          <motion.div
            className="flex-1"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={handleCustomerClick}
              className="relative w-full px-6 sm:px-10 py-6 sm:py-8 text-lg sm:text-xl font-semibold bg-gradient-to-r from-[#00ffff]/80 to-cyan-500/80 hover:from-[#00ffff] hover:to-cyan-400 text-white rounded-xl border border-[#00ffff]/50 overflow-hidden group transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                <Search className="w-5 h-5 sm:w-6 sm:h-6" />
                I'm a Customer
              </span>
            </Button>
          </motion.div>

          {/* Entrepreneur Button */}
          <motion.div
            className="flex-1"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={handleEntrepreneurClick}
              className="relative w-full px-6 sm:px-10 py-6 sm:py-8 text-lg sm:text-xl font-semibold bg-gradient-to-r from-[#ff00ff]/80 to-purple-500/80 hover:from-[#ff00ff] hover:to-purple-400 text-white rounded-xl border border-[#ff00ff]/50 overflow-hidden group transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,255,0.5)] neon-pulse"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                <Store className="w-5 h-5 sm:w-6 sm:h-6" />
                I'm an Entrepreneur
              </span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mb-12 sm:mb-16 px-4 w-full"
          variants={itemVariants}
        >
          {[
            { icon: Search, title: 'Easy Discovery', desc: 'Find local businesses instantly' },
            { icon: TrendingUp, title: 'Grow Your Business', desc: 'Reach thousands of customers' },
            { icon: Shield, title: 'Verified Listings', desc: 'Trust in authentic businesses' },
          ].map((feature, idx) => (
            <motion.div
              key={feature.title}
              className="glass-dark p-4 sm:p-6 rounded-xl text-center"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 0, 255, 0.5)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + idx * 0.1 }}
            >
              <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 text-[#00ffff]" />
              <h3 className="font-semibold text-white mb-1 text-sm sm:text-base">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          className="max-w-lg mx-auto text-center mb-10 sm:mb-12 px-4 w-full"
          variants={itemVariants}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-dark p-4 sm:p-6 rounded-xl border border-white/10"
            >
              <p className="text-base sm:text-lg italic text-gray-300 mb-3 sm:mb-4">
                "{testimonials[currentTestimonial].quote}"
              </p>
              <div className="text-sm text-gray-400">
                <span className="font-semibold text-[#ff00ff]">
                  {testimonials[currentTestimonial].author}
                </span>
                <span className="mx-2">•</span>
                <span>{testimonials[currentTestimonial].location}</span>
              </div>
              <div className="text-xs text-[#00ffff] mt-1">
                {testimonials[currentTestimonial].business}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Testimonial Indicators */}
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-[#ff00ff] w-6'
                    : 'bg-white/30 hover:bg-white/50 w-2'
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-3 gap-4 sm:gap-8 mb-10 sm:mb-12 px-4"
          variants={itemVariants}
        >
          {[
            { value: '10,000+', label: 'Local Businesses' },
            { value: '9', label: 'Provinces Covered' },
            { value: '50,000+', label: 'Happy Users' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#ff00ff] to-[#00ffff] bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.2, type: 'spring' }}
              >
                {stat.value}
              </motion.div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <motion.footer
          className="text-center text-sm text-gray-400 px-4"
          variants={itemVariants}
        >
          <p className="flex items-center justify-center gap-2 flex-wrap">
            <span>🇿🇦</span>
            <span>Proudly Supporting South African Small Businesses and Entrepreneurs</span>
            <span>🇿🇦</span>
          </p>
        </motion.footer>
      </motion.div>
    </div>
  );
}

export default LandingPage;
