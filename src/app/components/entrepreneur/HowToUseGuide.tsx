import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import {
  HelpCircle, Building2, Edit, Star, BarChart3,
  MapPin, FileText, ChevronRight, Play,
  Lightbulb, X
} from 'lucide-react';

interface GuideStep {
  title: string;
  description: string;
  tip?: string;
}

interface GuideCategory {
  id: string;
  title: string;
  icon: React.ElementType;
  color: string;
  steps: GuideStep[];
}

const guideCategories: GuideCategory[] = [
  {
    id: 'listing',
    title: 'Listing Your Business',
    icon: Building2,
    color: 'from-[#ff00ff] to-purple-500',
    steps: [
      {
        title: 'Click "Add Business"',
        description: 'Find the Add Business button in your navigation bar or dashboard.',
        tip: 'Make sure you have all your business details ready before starting.',
      },
      {
        title: 'Fill in Basic Information',
        description: 'Enter your business name, category, and a compelling description that tells customers what makes you unique.',
        tip: 'Use keywords that South African customers might search for!',
      },
      {
        title: 'Add Location Details',
        description: 'Provide your physical address or service areas. This helps local customers find you.',
        tip: 'Include your province and city for better visibility in local searches.',
      },
      {
        title: 'Upload Photos',
        description: 'Add high-quality images of your business, products, or services. First impressions matter!',
        tip: 'Businesses with photos get 2x more engagement.',
      },
      {
        title: 'Set Contact Information',
        description: 'Add phone numbers, email, and social media links so customers can reach you.',
        tip: 'Verify your contact info to build trust with customers.',
      },
      {
        title: 'Review & Publish',
        description: 'Preview your listing and make any final adjustments before going live.',
        tip: 'Your listing will be reviewed within 24 hours.',
      },
    ],
  },
  {
    id: 'manage',
    title: 'Managing Listings',
    icon: Edit,
    color: 'from-[#00ffff] to-cyan-500',
    steps: [
      {
        title: 'Access My Businesses',
        description: 'Go to "My Businesses" in the sidebar to see all your listings.',
      },
      {
        title: 'Edit Listing Details',
        description: 'Click on any listing to update information, photos, or contact details.',
        tip: 'Keep your listings updated, especially business hours!',
      },
      {
        title: 'Pause or Unpause',
        description: 'Temporarily hide a listing without deleting it using the pause feature.',
      },
      {
        title: 'View Listing Performance',
        description: 'See how many people viewed your listing and clicked through.',
      },
    ],
  },
  {
    id: 'reviews',
    title: 'Handling Reviews',
    icon: Star,
    color: 'from-yellow-500 to-orange-500',
    steps: [
      {
        title: 'Monitor Reviews',
        description: 'Check your dashboard regularly for new customer reviews.',
        tip: 'Enable notifications to get alerts for new reviews.',
      },
      {
        title: 'Respond Professionally',
        description: 'Reply to both positive and negative reviews in a professional manner.',
        tip: 'Responding to reviews shows you care about customer feedback!',
      },
      {
        title: 'Report Inappropriate Reviews',
        description: 'Flag reviews that violate our guidelines for moderation.',
      },
      {
        title: 'Encourage Happy Customers',
        description: 'Ask satisfied customers to leave reviews to build your reputation.',
        tip: 'Include your Rainbow Directory link in receipts or follow-up emails.',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Using Analytics',
    icon: BarChart3,
    color: 'from-green-500 to-emerald-500',
    steps: [
      {
        title: 'Access Analytics Dashboard',
        description: 'Navigate to Analytics to see your performance metrics.',
      },
      {
        title: 'Track Key Metrics',
        description: 'Monitor profile views, search appearances, and customer actions.',
      },
      {
        title: 'Identify Trends',
        description: 'Use date filters to see how your visibility changes over time.',
        tip: 'Notice patterns? Update your listing before peak seasons!',
      },
      {
        title: 'Compare Listings',
        description: 'If you have multiple businesses, compare their performance.',
      },
    ],
  },
  {
    id: 'sa-tips',
    title: 'South Africa Tips',
    icon: MapPin,
    color: 'from-[#007749] to-[#FFB81C]',
    steps: [
      {
        title: 'CIPC Registration',
        description: 'While not required to list, having CIPC registration builds customer trust.',
        tip: "You can register at cipc.co.za - it's quick and affordable!",
      },
      {
        title: 'BEE Compliance',
        description: 'Display your BEE status if applicable to attract corporate customers.',
      },
      {
        title: 'Local Payment Methods',
        description: 'List all payment methods you accept (EFT, SnapScan, Zapper, etc.).',
        tip: 'South Africans love variety in payment options!',
      },
      {
        title: 'Load Shedding Hours',
        description: 'Keep your business hours updated during load shedding schedules.',
        tip: "Mention if you have backup power - it's a big selling point!",
      },
      {
        title: 'Local Language',
        description: 'Consider adding descriptions in local languages for broader reach.',
        tip: 'Sawubona! Greetings in local languages make customers feel welcome.',
      },
    ],
  },
];

export function HowToUseGuide() {
  const [selectedCategory, setSelectedCategory] = useState('listing');
  const [isOpen, setIsOpen] = useState(false);

  const currentCategory = guideCategories.find(c => c.id === selectedCategory);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="nav-help relative group text-white/70 hover:text-white hover:bg-white/10"
          aria-label="How to use guide"
        >
          <HelpCircle className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ff00ff] rounded-full group-hover:animate-ping" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden glass-dark border-[#ff00ff]/30 p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-3 text-2xl text-white">
            <span className="p-2 rounded-lg bg-gradient-to-r from-[#ff00ff] to-[#00ffff]">
              <FileText className="w-6 h-6 text-white" />
            </span>
            How to Use Rainbow Directory
            <span className="ml-2">🇿🇦</span>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 p-6 h-[60vh]">
          {/* Sidebar Categories */}
          <div className="space-y-2 overflow-y-auto pr-2 dark-scrollbar">
            {guideCategories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-300 text-left ${
                    isActive
                      ? `bg-gradient-to-r ${category.color} text-white`
                      : 'hover:bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium">{category.title}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="overflow-y-auto pr-4 dark-scrollbar">
            <AnimatePresence mode="wait">
              {currentCategory && (
                <motion.div
                  key={currentCategory.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${currentCategory.color}`}>
                      <currentCategory.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{currentCategory.title}</h3>
                      <p className="text-sm text-gray-400">
                        {currentCategory.steps.length} steps
                      </p>
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="space-y-4">
                    {currentCategory.steps.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 pb-6 border-l-2 border-white/10 last:border-0 last:pb-0"
                      >
                        {/* Step Number */}
                        <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#ff00ff] to-[#00ffff] flex items-center justify-center text-xs font-bold text-white">
                          {index + 1}
                        </div>

                        <div className="ml-4">
                          <h4 className="font-semibold text-white mb-2">{step.title}</h4>
                          <p className="text-sm text-gray-400 mb-2">
                            {step.description}
                          </p>

                          {step.tip && (
                            <div className="flex items-start gap-2 p-2 bg-[#00ffff]/10 rounded-lg border border-[#00ffff]/30">
                              <Lightbulb className="w-4 h-4 text-[#00ffff] flex-shrink-0 mt-0.5" />
                              <p className="text-xs text-[#00ffff]">{step.tip}</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Video Tutorial Placeholder */}
                  {currentCategory.id === 'listing' && (
                    <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
                      <div className="flex items-center gap-3 mb-3">
                        <Play className="w-5 h-5 text-[#ff00ff]" />
                        <h4 className="font-semibold text-white">Video Tutorial</h4>
                      </div>
                      <div className="aspect-video bg-black/50 rounded-lg flex items-center justify-center">
                        <Button variant="outline" className="border-[#ff00ff]/50 text-[#ff00ff] hover:bg-[#ff00ff]/10">
                          <Play className="w-4 h-4 mr-2" />
                          Watch: How to List Your Business (3:45)
                        </Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer with quick actions */}
        <div className="flex items-center justify-between p-6 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <HelpCircle className="w-4 h-4" />
            <span>Still have questions? Chat with our AI assistant!</span>
          </div>
          <Button
            type="button"
            onClick={() => setIsOpen(false)}
            className="bg-gradient-to-r from-[#ff00ff] to-[#00ffff] text-white hover:opacity-90"
          >
            Got it, thanks!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default HowToUseGuide;
