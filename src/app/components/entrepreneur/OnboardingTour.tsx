import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/app/contexts/AuthContext';
import { Button } from '@/app/components/ui/button';
import {
  X, ChevronRight, ChevronLeft, Sparkles, Building2,
  BarChart3, HelpCircle, MessageCircle, Check
} from 'lucide-react';

interface TourStep {
  id: string;
  title: string;
  content: React.ReactNode;
  target?: string;
  position: 'center' | 'top' | 'bottom' | 'left' | 'right';
}

const tourSteps: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Rainbow Directory! 🌈',
    content: (
      <div className="space-y-3">
        <p className="text-gray-300">
          This is your entrepreneur dashboard. Here you can manage your business listings,
          track analytics, and connect with South African customers.
        </p>
        <div className="flex items-center gap-2 p-2 bg-[#007749]/20 rounded-lg border border-[#007749]/30">
          <span>🇿🇦</span>
          <span className="text-sm text-[#007749]">Proudly supporting local SA businesses!</span>
        </div>
      </div>
    ),
    position: 'center',
  },
  {
    id: 'add-business',
    title: 'Add Your Business 🏢',
    content: (
      <div className="space-y-3">
        <p className="text-gray-300">Click the "Add Business" button to list your business. Include:</p>
        <ul className="text-sm text-gray-400 space-y-1 ml-4">
          <li className="flex items-center gap-2"><Check className="w-3 h-3 text-[#00ff00]" /> Business name and category</li>
          <li className="flex items-center gap-2"><Check className="w-3 h-3 text-[#00ff00]" /> Location (city, province)</li>
          <li className="flex items-center gap-2"><Check className="w-3 h-3 text-[#00ff00]" /> Contact information</li>
          <li className="flex items-center gap-2"><Check className="w-3 h-3 text-[#00ff00]" /> Photos and description</li>
        </ul>
        <div className="flex items-center gap-2 p-2 bg-[#00ffff]/10 rounded-lg border border-[#00ffff]/30">
          <Sparkles className="w-4 h-4 text-[#00ffff]" />
          <span className="text-xs text-[#00ffff]">Complete listings get 3x more visibility!</span>
        </div>
      </div>
    ),
    target: '.nav-add-business',
    position: 'bottom',
  },
  {
    id: 'dashboard',
    title: 'Your Dashboard 📊',
    content: (
      <div className="space-y-3">
        <p className="text-gray-300">
          Your dashboard shows an overview of all your business listings. You can:
        </p>
        <ul className="text-sm text-gray-400 space-y-1 ml-4">
          <li>• View and edit your listings</li>
          <li>• See performance metrics at a glance</li>
          <li>• Manage customer reviews</li>
          <li>• Update business information</li>
        </ul>
      </div>
    ),
    target: '.dashboard-section',
    position: 'center',
  },
  {
    id: 'analytics',
    title: 'Track Performance 📈',
    content: (
      <div className="space-y-3">
        <p className="text-gray-300">See how your businesses are performing:</p>
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 bg-white/5 rounded text-center">
            <div className="text-lg font-bold text-[#ff00ff]">Views</div>
            <div className="text-xs text-gray-400">Profile visits</div>
          </div>
          <div className="p-2 bg-white/5 rounded text-center">
            <div className="text-lg font-bold text-[#00ffff]">Clicks</div>
            <div className="text-xs text-gray-400">Customer actions</div>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Use these insights to improve your listings and reach more customers!
        </p>
      </div>
    ),
    position: 'center',
  },
  {
    id: 'help',
    title: 'Need Help? 💬',
    content: (
      <div className="space-y-3">
        <p className="text-gray-300">
          We're here to support you! Access help anytime:
        </p>
        <ul className="text-sm text-gray-400 space-y-2">
          <li className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#ff00ff]" />
            <span>Comprehensive guides and tutorials</span>
          </li>
          <li className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#00ffff]" />
            <span>AI assistant available 24/7</span>
          </li>
        </ul>
        <div className="flex items-center gap-2 p-2 bg-[#007749]/20 rounded-lg border border-[#007749]/30">
          <span>🇿🇦</span>
          <span className="text-xs">SA-specific tips on local regulations and marketing!</span>
        </div>
      </div>
    ),
    position: 'center',
  },
];

export function OnboardingTour() {
  const { user, completeOnboarding } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Start tour for new users who haven't completed onboarding
    if (user && !user.onboardingCompleted) {
      const timer = setTimeout(() => setIsOpen(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    setIsOpen(false);
    completeOnboarding();
  };

  const handleComplete = () => {
    setIsOpen(false);
    completeOnboarding();
  };

  if (!isOpen) return null;

  const step = tourSteps[currentStep];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-[100]"
            onClick={handleSkip}
          />

          {/* Tour Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md mx-4"
          >
            <div className="glass-dark rounded-2xl border border-[#ff00ff]/30 overflow-hidden">
              {/* Header */}
              <div className="relative p-6 pb-4 bg-gradient-to-r from-[#ff00ff]/20 to-[#00ffff]/20">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                  aria-label="Close tour"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Progress indicator */}
                <div className="flex gap-1 mb-4">
                  {tourSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        index <= currentStep ? 'bg-gradient-to-r from-[#ff00ff] to-[#00ffff]' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>

                <motion.h2
                  key={step.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xl font-bold text-white"
                >
                  {step.title}
                </motion.h2>
              </div>

              {/* Content */}
              <div className="p-6 pt-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step.content}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="p-6 pt-4 flex items-center justify-between border-t border-white/10">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Skip tour
                </button>

                <div className="flex items-center gap-2">
                  {currentStep > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handlePrev}
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleNext}
                    className="bg-gradient-to-r from-[#ff00ff] to-[#00ffff] text-white hover:opacity-90"
                  >
                    {currentStep === tourSteps.length - 1 ? (
                      <>
                        Get Started
                        <Sparkles className="w-4 h-4 ml-1" />
                      </>
                    ) : (
                      <>
                        Next
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Step counter */}
              <div className="text-center pb-4 text-xs text-gray-500">
                Step {currentStep + 1} of {tourSteps.length}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default OnboardingTour;
