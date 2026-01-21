import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import { BusinessDashboard } from '@/app/pages/BusinessDashboard';
import { TechSpoke } from '@/app/pages/TechSpoke';
import { OnboardingTour } from '@/app/components/entrepreneur/OnboardingTour';
import { HowToUseGuide } from '@/app/components/entrepreneur/HowToUseGuide';
import { usePortal } from '@/app/contexts/PortalContext';
import { useAuth } from '@/app/contexts/AuthContext';
import { Menu, X, Home, LayoutDashboard, Plus, Wrench, ArrowLeft, LogOut } from 'lucide-react';

export function EntrepreneurDashboard() {
  const navigate = useNavigate();
  const { setPortalType } = usePortal();
  const { user, logout, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ensure portal type is set to entrepreneur and check auth
  useEffect(() => {
    setPortalType('entrepreneur');

    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      navigate('/auth/login');
    }
  }, [setPortalType, isAuthenticated, navigate]);

  const handleNavigate = (page: string, data?: any) => {
    // Handle navigation back to customer section
    if (page === 'home' || page === 'search') {
      navigate('/customer');
      return;
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Dashboard', page: 'dashboard', icon: LayoutDashboard },
    { label: 'Tech Spoke', page: 'tech-spoke', icon: Wrench },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <BusinessDashboard onNavigate={handleNavigate} />;
      case 'tech-spoke':
        return <TechSpoke onNavigate={handleNavigate} />;
      default:
        return <BusinessDashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Onboarding Tour */}
      <OnboardingTour />

      {/* Entrepreneur Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline text-sm">Back</span>
              </button>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <span className="font-bold text-sm">RD</span>
                </div>
                <div className="hidden sm:block">
                  <h1 className="font-semibold text-sm">Entrepreneur Portal</h1>
                  <p className="text-xs text-white/70">
                    {user?.businessName || 'Manage your business'} 🇿🇦
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => setCurrentPage(item.page)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    currentPage === item.page
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              {/* How to Use Guide */}
              <HowToUseGuide />

              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/customer')}
                className="text-white/70 hover:text-white hover:bg-white/10 rounded-full"
              >
                <Home className="w-4 h-4 mr-2" />
                Browse Directory
              </Button>
              <Button
                onClick={() => setCurrentPage('dashboard')}
                className="nav-add-business bg-white text-indigo-600 hover:bg-white/90 rounded-full text-sm px-4"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Business
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-white/70 hover:text-white hover:bg-white/10 rounded-full"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/20">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(item.page);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                      currentPage === item.page
                        ? 'bg-white/20 text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
                <div className="border-t border-white/20 pt-3 mt-2 px-4 space-y-2">
                  <Button
                    variant="outline"
                    className="w-full border-white/30 text-white hover:bg-white/10 rounded-xl"
                    onClick={() => {
                      navigate('/customer');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Browse Directory
                  </Button>
                  <Button
                    className="w-full bg-white text-indigo-600 hover:bg-white/90 rounded-xl"
                    onClick={() => {
                      setCurrentPage('dashboard');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your Business
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-white/30 text-white hover:bg-white/10 rounded-xl"
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 dashboard-section">
        {renderPage()}
      </main>

      {/* Footer for Entrepreneur */}
      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400">
            © 2026 Rainbow Directory - Entrepreneur Portal. Made with love in South Africa. 🇿🇦
          </p>
          <div className="mt-2 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/customer')}
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              Switch to Customer View
            </button>
            <span className="text-gray-600">|</span>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm text-gray-400 hover:text-white"
            >
              Sign Out
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default EntrepreneurDashboard;
