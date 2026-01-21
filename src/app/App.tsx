import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/app/contexts/AuthContext';
import { PortalProvider } from '@/app/contexts/PortalContext';
import { LandingPage } from '@/app/pages/LandingPage';
import { CustomerDashboard } from '@/app/pages/CustomerDashboard';
import { EntrepreneurDashboard } from '@/app/pages/EntrepreneurDashboard';
import { EntrepreneurLogin } from '@/app/pages/auth/EntrepreneurLogin';
import { EntrepreneurSignup } from '@/app/pages/auth/EntrepreneurSignup';
import { ChatBot } from '@/app/components/chatbot/ChatBot';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <PortalProvider>
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* Auth Routes */}
            <Route path="/auth/login" element={<EntrepreneurLogin />} />
            <Route path="/auth/signup" element={<EntrepreneurSignup />} />

            {/* Customer Portal */}
            <Route path="/customer" element={<CustomerDashboard />} />

            {/* Entrepreneur Portal */}
            <Route path="/entrepreneur" element={<EntrepreneurDashboard />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>

          {/* Site-wide Chatbot */}
          <ChatBot />
        </PortalProvider>
      </AuthProvider>
    </Router>
  );
}
