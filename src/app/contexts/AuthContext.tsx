import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'entrepreneur';
  businessName?: string;
  location?: string;
  province?: string;
  isVerified: boolean;
  onboardingCompleted: boolean;
}

interface SignupData {
  email: string;
  password: string;
  name: string;
  businessName: string;
  location: string;
  province: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  verifyEmail: (otp: string) => Promise<boolean>;
  resendOTP: () => Promise<void>;
  completeOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const storedUser = localStorage.getItem('rainbowUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('rainbowUser');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock user data - in production, this would come from your API
      const userData: User = {
        id: 'user-' + Date.now(),
        email,
        name: email.split('@')[0],
        role: 'entrepreneur',
        isVerified: true,
        onboardingCompleted: false,
      };

      setUser(userData);
      localStorage.setItem('rainbowUser', JSON.stringify(userData));
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: SignupData) => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1500));

      const userData: User = {
        id: 'user-' + Date.now(),
        email: data.email,
        name: data.name,
        role: 'entrepreneur',
        businessName: data.businessName,
        location: data.location,
        province: data.province,
        isVerified: false,
        onboardingCompleted: false,
      };

      setUser(userData);
      localStorage.setItem('rainbowUser', JSON.stringify(userData));
    } finally {
      setIsLoading(false);
    }
  };

  const verifyEmail = async (otp: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API verification - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // For demo, accept any 6-digit OTP
      if (otp.length === 6) {
        const updatedUser = user ? { ...user, isVerified: true } : null;
        setUser(updatedUser);
        if (updatedUser) {
          localStorage.setItem('rainbowUser', JSON.stringify(updatedUser));
        }
        return true;
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const resendOTP = async () => {
    // Simulate sending OTP - replace with actual API
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('OTP resent to', user?.email);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rainbowUser');
  };

  const completeOnboarding = () => {
    if (user) {
      const updatedUser = { ...user, onboardingCompleted: true };
      setUser(updatedUser);
      localStorage.setItem('rainbowUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      signup,
      logout,
      verifyEmail,
      resendOTP,
      completeOnboarding,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;
