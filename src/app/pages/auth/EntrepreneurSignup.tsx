import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import {
  Building2, Mail, Lock, User, MapPin, Check,
  ArrowRight, ArrowLeft, Sparkles, Eye, EyeOff
} from 'lucide-react';

const SA_PROVINCES = [
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'Northern Cape',
  'North West',
  'Western Cape',
];

const STEPS = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Business Details', icon: Building2 },
  { id: 3, title: 'Verification', icon: Check },
];

export function EntrepreneurSignup() {
  const navigate = useNavigate();
  const { signup, verifyEmail, resendOTP, isLoading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    location: '',
    province: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const validateStep1 = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.businessName || !formData.location || !formData.province) {
      setError('Please fill in all business details');
      return false;
    }
    return true;
  };

  const handleNext = async () => {
    setError('');

    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 2) {
      if (!validateStep2()) return;

      try {
        await signup(formData);
        setCurrentStep(3);
      } catch (err) {
        setError('Signup failed. Please try again.');
        return;
      }
    }

    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete verification code');
      return;
    }

    const success = await verifyEmail(otpString);
    if (success) {
      navigate('/entrepreneur');
    } else {
      setError('Invalid verification code. Please try again.');
    }
  };

  const handleResendOTP = async () => {
    await resendOTP();
    setOtp(['', '', '', '', '', '']);
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 px-4 py-12">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff00ff]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ffff]/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg relative z-10"
      >
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#ff00ff] to-[#00ffff]"
                initial={{ width: '0%' }}
                animate={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center">
                  <motion.div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isActive
                      ? 'bg-gradient-to-r from-[#ff00ff] to-[#00ffff] border-transparent'
                      : isCompleted
                        ? 'bg-[#00ff00]/20 border-[#00ff00]'
                        : 'bg-white/5 border-white/20'
                      }`}
                    animate={isActive ? {
                      boxShadow: [
                        '0 0 10px rgba(255, 0, 255, 0.3)',
                        '0 0 20px rgba(255, 0, 255, 0.6)',
                        '0 0 10px rgba(255, 0, 255, 0.3)',
                      ],
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5 text-[#00ff00]" />
                    ) : (
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    )}
                  </motion.div>
                  <span className={`mt-2 text-xs ${isActive ? 'text-white' : 'text-gray-400'
                    }`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card */}
        <div className="glass-dark p-8 rounded-2xl border border-[#ff00ff]/30">
          <AnimatePresence mode="wait">
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-white mb-2">
                    Join the Rainbow Directory 🌈
                  </h1>
                  <p className="text-gray-400">
                    Let's start with your personal information
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="name"
                        placeholder="Thabo Mbeki"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-[#00ffff]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="thabo@business.co.za"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-[#00ffff]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-white">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="pl-10 pr-10 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-[#00ffff]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500">
                      Must be at least 8 characters
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-[#00ffff]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Business Details */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-white mb-2">
                    Tell Us About Your Business 🏢
                  </h1>
                  <p className="text-gray-400">
                    Help South African customers find you
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessName" className="text-white">Business Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="businessName"
                        placeholder="Ubuntu Coffee House"
                        value={formData.businessName}
                        onChange={(e) => handleInputChange('businessName', e.target.value)}
                        className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-[#00ffff]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="province" className="text-white">Province</Label>
                    <Select
                      value={formData.province}
                      onValueChange={(value) => handleInputChange('province', value)}
                    >
                      <SelectTrigger className="bg-white/5 border-white/20 text-white focus:ring-[#00ffff]/20">
                        <SelectValue placeholder="Select your province" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-white/20">
                        {SA_PROVINCES.map((province) => (
                          <SelectItem
                            key={province}
                            value={province}
                            className="text-white hover:bg-white/10 focus:bg-white/10"
                          >
                            {province}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-white">City/Town</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="location"
                        placeholder="Johannesburg, Sandton"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-[#00ffff]"
                      />
                    </div>
                  </div>

                  {/* Country indicator (fixed to South Africa) */}
                  <div className="flex items-center gap-2 p-3 bg-[#007749]/10 rounded-lg border border-[#007749]/30">
                    <span className="text-xl">🇿🇦</span>
                    <span className="text-sm text-gray-400">
                      Country: <span className="text-white font-medium">South Africa</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Email Verification */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <motion.div
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#00ff00]/20 to-[#00ffff]/20 mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Mail className="w-8 h-8 text-[#00ff00]" />
                  </motion.div>
                  <h1 className="text-2xl font-bold text-white mb-2">
                    Verify Your Email 📧
                  </h1>
                  <p className="text-gray-400">
                    We've sent a 6-digit code to <span className="text-[#00ffff]">{formData.email}</span>
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {/* OTP Input */}
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="w-12 h-14 text-center text-2xl font-bold bg-white/5 border-white/20 text-white focus:border-[#00ffff] focus:ring-[#00ffff]/20"
                    />
                  ))}
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="text-sm text-gray-400 hover:text-[#00ffff] transition-colors"
                  >
                    Didn't receive the code? <span className="underline">Resend</span>
                  </button>
                </div>

                <Button
                  type="button"
                  onClick={handleVerify}
                  disabled={isLoading}
                  className="w-full py-6 bg-gradient-to-r from-[#00ff00] to-[#00ffff] hover:from-[#00ff00] hover:to-[#ff00ff] text-black font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,0,0.5)]"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                    />
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Verify & Continue
                      <Sparkles className="w-5 h-5" />
                    </span>
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons (Steps 1-2) */}
          {currentStep < 3 && (
            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="flex-1 py-6 border-white/20 text-white hover:bg-white/10"
                >
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  Back
                </Button>
              )}
              <Button
                type="button"
                onClick={handleNext}
                disabled={isLoading}
                className={`${currentStep === 1 ? 'w-full' : 'flex-1'} py-6 bg-gradient-to-r from-[#ff00ff] to-[#bf00ff] hover:from-[#ff00ff] hover:to-[#00ffff] text-white rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,255,0.5)]`}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    {currentStep === 2 ? 'Create Account' : 'Continue'}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </div>
          )}
        </div>

        {/* Back to Login */}
        <motion.div
          className="text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            to="/auth/login"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            Already have an account? <span className="text-[#ff00ff]">Sign in</span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default EntrepreneurSignup;
