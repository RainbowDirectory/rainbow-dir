import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { WelcomeBanner } from '@/app/components/WelcomeBanner';
import { Homepage } from '@/app/pages/Homepage';
import { SearchResults } from '@/app/pages/SearchResults';
import { BusinessDetail } from '@/app/pages/BusinessDetail';
import { UserDashboard } from '@/app/pages/UserDashboard';
import { usePortal } from '@/app/contexts/PortalContext';

export function CustomerDashboard() {
  const navigate = useNavigate();
  const { setPortalType } = usePortal();
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState<any>(null);

  // Ensure portal type is set to customer when this page loads
  useEffect(() => {
    setPortalType('customer');
  }, [setPortalType]);

  const handleNavigate = (page: string, data?: any) => {
    // Handle navigation to entrepreneur section
    if (page === 'business-dashboard') {
      navigate('/entrepreneur');
      return;
    }

    setCurrentPage(page);
    setPageData(data || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage onNavigate={handleNavigate} />;
      case 'search':
        return <SearchResults onNavigate={handleNavigate} />;
      case 'business-detail':
        return <BusinessDetail onNavigate={handleNavigate} />;
      case 'user-dashboard':
        return <UserDashboard onNavigate={handleNavigate} />;
      default:
        return <Homepage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WelcomeBanner />
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default CustomerDashboard;
