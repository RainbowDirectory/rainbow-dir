import { useState } from 'react';
import { Menu, X, Home, Search, User, Settings, Plus } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { usePortal } from '@/app/contexts/PortalContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isEntrepreneur } = usePortal();

  const navItems = [
    { label: 'Home', page: 'home', icon: Home },
    { label: 'Search', page: 'search', icon: Search },
    { label: 'Profile', page: 'user-dashboard', icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">RD</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-semibold text-gray-900 text-sm">Rainbow Directory</h1>
                <p className="text-xs text-gray-500">South Africa 🇿🇦</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  currentPage === item.page
                    ? 'bg-pink-50 text-red-500'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Only show Add Business button for entrepreneurs */}
            {isEntrepreneur && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('business-dashboard')}
                  className="text-gray-600 rounded-full"
                >
                  <Settings className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => onNavigate('business-dashboard')}
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-full text-sm px-4"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Business
                </Button>
              </>
            )}

            {/* For customers, show a different CTA */}
            {!isEntrepreneur && (
              <Button
                onClick={() => onNavigate('search')}
                className="bg-gradient-to-r from-[#00ffff] to-cyan-500 hover:from-[#00ffff] hover:to-cyan-400 text-gray-900 rounded-full text-sm px-4 font-medium"
              >
                <Search className="w-4 h-4 mr-1" />
                Find Businesses
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => {
                    onNavigate(item.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    currentPage === item.page
                      ? 'bg-pink-50 text-red-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-100 pt-3 mt-2 px-4">
                {/* Only show Add Business button for entrepreneurs in mobile menu */}
                {isEntrepreneur ? (
                  <Button
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl"
                    onClick={() => {
                      onNavigate('business-dashboard');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your Business
                  </Button>
                ) : (
                  <Button
                    className="w-full bg-gradient-to-r from-[#00ffff] to-cyan-500 hover:from-[#00ffff] hover:to-cyan-400 text-gray-900 rounded-xl font-medium"
                    onClick={() => {
                      onNavigate('search');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Find Local Businesses
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
