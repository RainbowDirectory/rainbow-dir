/**
 * Welcome Banner Component
 *
 * Displays a one-time welcome message explaining the directory
 */

import { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';

export function WelcomeBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenBanner = localStorage.getItem('business-directory-welcome-seen');
    if (!hasSeenBanner) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('business-directory-welcome-seen', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
      <Card className="max-w-md w-full p-6 relative border-0 shadow-2xl rounded-2xl">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClose}
          className="absolute top-3 right-3 rounded-full"
        >
          <X className="w-4 h-4" />
        </Button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome! 👋
          </h2>
          <p className="text-gray-600">
            Discover local businesses in South Africa
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="bg-pink-50 p-4 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-2 text-sm">Featured Businesses:</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>🎂 <strong>Monate Cakes</strong> - Custom cakes for all occasions</li>
              <li>🔥 <strong>OxyGas</strong> - Reliable gas supply & delivery</li>
              <li>🧼 <strong>CollyWash</strong> - Handmade cleaning products</li>
            </ul>
          </div>

          <p className="text-xs text-gray-500 text-center">
            Click on any business to visit their website
          </p>
        </div>

        <Button
          onClick={handleClose}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 rounded-xl"
        >
          Start Exploring
        </Button>
      </Card>
    </div>
  );
}
