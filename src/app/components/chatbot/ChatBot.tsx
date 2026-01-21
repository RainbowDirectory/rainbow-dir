import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  MessageCircle, X, Minimize2, Maximize2, Send,
  Bot, User, Sparkles, Search, Building2, HelpCircle,
  MapPin, ChevronRight
} from 'lucide-react';
import { usePortal } from '@/app/contexts/PortalContext';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  quickReplies?: QuickReply[];
}

interface QuickReply {
  label: string;
  action: string;
}

const SA_PROVINCES = [
  'Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape',
  'Free State', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'
];

const BUSINESS_CATEGORIES = [
  'Restaurants & Food', 'Retail & Shopping', 'Services',
  'Health & Wellness', 'Tourism & Travel'
];

// Bot responses based on keywords
const getBotResponse = (message: string, portalType: string | null): { content: string; quickReplies?: QuickReply[] } => {
  const lower = message.toLowerCase();

  // Greetings
  if (lower.match(/^(hi|hello|hey|sawubona|molo|dumela|howzit)/)) {
    return {
      content: portalType === 'entrepreneur'
        ? "Sawubona! Welcome back, entrepreneur! How can I help you manage your business today?"
        : "Sawubona! Welcome to Rainbow Directory! I'm here to help you discover amazing South African businesses. What would you like to do?",
      quickReplies: portalType === 'entrepreneur'
        ? [
          { label: 'Add Business', action: 'list' },
          { label: 'View Analytics', action: 'analytics' },
          { label: 'Get Help', action: 'help' },
        ]
        : [
          { label: 'Search Businesses', action: 'search' },
          { label: 'Browse Categories', action: 'categories' },
          { label: 'Find Near Me', action: 'location' },
        ],
    };
  }

  // Search related
  if (lower.includes('search') || lower.includes('find')) {
    if (lower.includes('province') || lower.includes('location') || lower.includes('area') || lower.includes('near')) {
      return {
        content: "Let's find businesses near you! Which province are you in?",
        quickReplies: SA_PROVINCES.slice(0, 4).map(p => ({ label: p, action: `province_${p}` })),
      };
    }
    return {
      content: "Searching for businesses is easy! Here's how:\n\n1. Use the search bar at the top of any page\n2. Filter by category, location, or keywords\n3. Browse by province or city\n\nWhat type of business are you looking for?",
      quickReplies: BUSINESS_CATEGORIES.slice(0, 4).map(c => ({ label: c, action: `category_${c}` })),
    };
  }

  // Location/Province
  if (lower.includes('province') || lower.includes('gauteng') || lower.includes('cape') ||
    lower.includes('natal') || lower.includes('johannesburg') || lower.includes('durban') ||
    lower.includes('pretoria')) {
    return {
      content: "Let me help you find businesses in your area! Select your province:",
      quickReplies: SA_PROVINCES.slice(0, 4).map(p => ({ label: p, action: `province_${p}` })),
    };
  }

  // Business listing
  if (lower.includes('list') || lower.includes('add') || lower.includes('register')) {
    if (lower.includes('business') || lower.includes('company') || lower.includes('shop')) {
      return {
        content: "Ready to list your business? Here's what you need:\n\n1. Click 'I'm an Entrepreneur' on the landing page\n2. Sign up or log in to your account\n3. Click 'Add Business' in your dashboard\n4. Fill in your business details\n5. Add photos and contact info\n6. Submit for review!\n\nComplete listings get 3x more visibility!",
        quickReplies: [
          { label: 'Start Listing', action: 'start_listing' },
          { label: 'Learn More', action: 'listing_help' },
        ],
      };
    }
  }

  // Categories
  if (lower.includes('categor')) {
    return {
      content: "We have businesses in many categories! Here are some popular ones:",
      quickReplies: BUSINESS_CATEGORIES.map(c => ({ label: c, action: `category_${c}` })),
    };
  }

  // Help/FAQ
  if (lower.includes('help') || lower.includes('faq') || lower.includes('how')) {
    return {
      content: "Here are some frequently asked questions:\n\n**Is Rainbow Directory free?**\nYes! Basic listing and searching is completely free.\n\n**How long does verification take?**\nUsually within 24 hours.\n\n**Can I list multiple businesses?**\nYes, entrepreneurs can manage multiple listings!\n\n**Is this only for South African businesses?**\nYes, we focus on supporting local SA businesses.",
      quickReplies: [
        { label: 'Contact Support', action: 'support' },
        { label: 'More FAQs', action: 'more_faq' },
      ],
    };
  }

  // Pricing
  if (lower.includes('price') || lower.includes('cost') || lower.includes('free') || lower.includes('pay')) {
    return {
      content: "Rainbow Directory Pricing:\n\n**Basic (Free)**\n- List up to 2 businesses\n- Basic analytics\n- Standard listing visibility\n\n**Premium (Coming Soon)**\n- Unlimited listings\n- Featured placement\n- Advanced analytics\n- Priority support\n\nStart free today and grow your business!",
      quickReplies: [
        { label: 'Get Started Free', action: 'start_free' },
        { label: 'Learn About Premium', action: 'premium' },
      ],
    };
  }

  // Contact/Support
  if (lower.includes('contact') || lower.includes('support') || lower.includes('email') || lower.includes('phone')) {
    return {
      content: "Need more help? Here's how to reach us:\n\n**Email:** support@rainbowdirectory.co.za\n**Hours:** Mon-Fri, 8:00-17:00 SAST\n\nFor urgent issues, use the contact form in your dashboard.",
      quickReplies: [
        { label: 'Send Email', action: 'email' },
        { label: 'Back to Help', action: 'help' },
      ],
    };
  }

  // Thank you
  if (lower.includes('thank') || lower.includes('thanks') || lower.includes('dankie')) {
    return {
      content: "You're welcome! Is there anything else I can help you with? Remember, I'm here 24/7 to assist you with Rainbow Directory.",
      quickReplies: [
        { label: 'Search Businesses', action: 'search' },
        { label: 'Get Help', action: 'help' },
      ],
    };
  }

  // Province responses
  if (lower.startsWith('province_')) {
    const province = lower.replace('province_', '');
    return {
      content: `Great choice! ${province} has many amazing businesses. Use the search page to explore all listings in ${province}, or tell me what type of business you're looking for.`,
      quickReplies: BUSINESS_CATEGORIES.slice(0, 3).map(c => ({ label: c, action: `category_${c}` })),
    };
  }

  // Category responses
  if (lower.startsWith('category_')) {
    const category = lower.replace('category_', '');
    return {
      content: `Looking for ${category}? Great! You can find many options on our search page. Would you like to narrow down by location?`,
      quickReplies: [
        { label: 'Near Me', action: 'location' },
        { label: 'All Provinces', action: 'all_provinces' },
      ],
    };
  }

  // Default response
  return {
    content: "I'm not sure I understood that. Let me show you what I can help with:",
    quickReplies: [
      { label: 'Search Businesses', action: 'search' },
      { label: 'List My Business', action: 'list' },
      { label: 'Get Help', action: 'help' },
      { label: 'Find by Location', action: 'location' },
    ],
  };
};

export function ChatBot() {
  const { portalType } = usePortal();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        type: 'bot',
        content: portalType === 'entrepreneur'
          ? "Sawubona! Welcome to your Entrepreneur Dashboard! I'm RainbowBot, here to help you manage your business listings. How can I assist you today?"
          : "Sawubona! Welcome to Rainbow Directory! I'm RainbowBot, your guide to discovering amazing South African businesses. How can I help you today?",
        timestamp: new Date(),
        quickReplies: portalType === 'entrepreneur'
          ? [
            { label: 'How to list', action: 'list' },
            { label: 'View guide', action: 'help' },
            { label: 'FAQs', action: 'faq' },
          ]
          : [
            { label: 'Search businesses', action: 'search' },
            { label: 'Browse categories', action: 'categories' },
            { label: 'Near me', action: 'location' },
          ],
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, portalType]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const response = getBotResponse(content, portalType);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: response.content,
        timestamp: new Date(),
        quickReplies: response.quickReplies,
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  const handleQuickReply = (action: string) => {
    handleSendMessage(action);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50 chatbot-trigger">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Button
                type="button"
                onClick={() => setIsOpen(true)}
                className="relative w-14 h-14 rounded-full bg-gradient-to-r from-[#ff00ff] to-[#bf00ff] hover:from-[#ff00ff] hover:to-[#00ffff] shadow-lg hover:shadow-[0_0_30px_rgba(255,0,255,0.5)] transition-all duration-300"
                aria-label="Open chat assistant"
              >
                <MessageCircle className="w-6 h-6" />

                {/* Animated ring */}
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-[#ff00ff]"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />
              </Button>

              {/* Tooltip */}
              <motion.div
                className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900 rounded-lg text-xs whitespace-nowrap text-white border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
              >
                Need help? Chat with me!
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed bottom-6 right-6 z-50 ${isMinimized ? 'w-72 h-14' : 'w-[380px] h-[500px]'
              } rounded-2xl overflow-hidden shadow-2xl shadow-[#ff00ff]/20`}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#ff00ff] to-[#bf00ff]">
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(255, 255, 255, 0.4)',
                      '0 0 0 10px rgba(255, 255, 255, 0)',
                    ]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Bot className="w-5 h-5 text-white" />
                </motion.div>
                <div>
                  <h3 className="font-semibold text-white text-sm">RainbowBot</h3>
                  <p className="text-xs text-white/70">Always here to help</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="w-8 h-8 text-white hover:bg-white/20"
                  aria-label={isMinimized ? 'Maximize chat' : 'Minimize chat'}
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 text-white hover:bg-white/20"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Chat Content */}
            {!isMinimized && (
              <div className="flex flex-col h-[calc(100%-56px)] bg-gray-900/95 backdrop-blur-xl">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 dark-scrollbar">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start gap-2 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : ''
                        }`}>
                        {/* Avatar */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.type === 'bot'
                          ? 'bg-gradient-to-r from-[#ff00ff] to-[#00ffff]'
                          : 'bg-gray-700'
                          }`}>
                          {message.type === 'bot' ? (
                            <Bot className="w-4 h-4 text-white" />
                          ) : (
                            <User className="w-4 h-4 text-white" />
                          )}
                        </div>

                        {/* Message Content */}
                        <div className={`rounded-2xl px-4 py-2 ${message.type === 'bot'
                          ? 'bg-[#ff00ff]/15 border border-[#ff00ff]/30 rounded-tl-sm'
                          : 'bg-[#00ffff]/15 border border-[#00ffff]/30 rounded-tr-sm'
                          }`}>
                          <p className="text-sm text-white whitespace-pre-wrap">{message.content}</p>

                          {/* Quick Replies */}
                          {message.quickReplies && message.quickReplies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {message.quickReplies.map((reply, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => handleQuickReply(reply.action)}
                                  className="px-3 py-1.5 text-xs rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:border-[#ff00ff]/50 transition-colors text-white"
                                >
                                  {reply.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ff00ff] to-[#00ffff] flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-[#ff00ff]/15 border border-[#ff00ff]/30 rounded-2xl rounded-tl-sm px-4 py-3">
                        <div className="flex gap-1">
                          <motion.div
                            className="w-2 h-2 bg-[#ff00ff] rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-[#ff00ff] rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity, delay: 0.15 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-[#ff00ff] rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity, delay: 0.3 }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-4 border-t border-white/10">
                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00ffff] focus:ring-[#00ffff]/20"
                    />
                    <Button
                      type="submit"
                      disabled={!inputValue.trim() || isTyping}
                      className="bg-gradient-to-r from-[#ff00ff] to-[#00ffff] text-white hover:opacity-90 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatBot;
