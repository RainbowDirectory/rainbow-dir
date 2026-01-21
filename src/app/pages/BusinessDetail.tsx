import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';
import {
  MapPin,
  Star,
  Crown,
  Phone,
  Mail,
  Globe,
  Clock,
  Share2,
  Heart,
  ChevronLeft,
  Send,
  ExternalLink,
  ThumbsUp,
  Calendar,
  Award,
} from 'lucide-react';

interface BusinessDetailProps {
  onNavigate: (page: string, data?: any) => void;
}

export function BusinessDetail({ onNavigate }: BusinessDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const business = {
    id: 1,
    name: 'PayFast Solutions',
    category: 'Finance & Payments',
    tagline: 'South Africa\'s Most Trusted Payment Gateway',
    description: 'PayFast is a leading payment processing service provider in South Africa. We offer secure, reliable, and fast payment solutions for businesses of all sizes. From small startups to large enterprises, our platform handles millions of transactions with industry-leading security and support.',
    location: 'Cape Town CBD',
    province: 'Western Cape',
    rating: 4.8,
    reviews: 234,
    price: 'From R299/month',
    isPremium: true,
    isFormal: true,
    phone: '+27 21 123 4567',
    email: 'hello@payfast.co.za',
    website: 'www.payfast.co.za',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM',
    founded: '2015',
    employees: '50-100',
    features: [
      'Secure payment processing',
      'Multiple payment methods',
      'Real-time analytics',
      'Fraud prevention',
      'Mobile-optimized',
      'API integration',
    ],
  };

  const reviews = [
    {
      id: 1,
      author: 'Themba Ndlovu',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Excellent service! PayFast has transformed how we handle payments. The integration was smooth and support is outstanding.',
      helpful: 24,
    },
    {
      id: 2,
      author: 'Sarah van der Merwe',
      rating: 5,
      date: '1 month ago',
      comment: 'Very reliable payment gateway. We\'ve processed thousands of transactions without any issues. Highly recommended for SA businesses.',
      helpful: 18,
    },
    {
      id: 3,
      author: 'Mandla Sithole',
      rating: 4,
      date: '2 months ago',
      comment: 'Great platform with competitive pricing. The only minor issue is the dashboard could be more intuitive, but overall very satisfied.',
      helpful: 12,
    },
  ];

  const gallery = [
    { id: 1, emoji: '💳', label: 'Payment Interface' },
    { id: 2, emoji: '📊', label: 'Analytics Dashboard' },
    { id: 3, emoji: '📱', label: 'Mobile App' },
    { id: 4, emoji: '🔒', label: 'Security Features' },
  ];

  const StarRating = ({ rating, size = 'default' }: { rating: number; size?: 'small' | 'default' | 'large' }) => {
    const sizeClasses = {
      small: 'w-4 h-4',
      default: 'w-5 h-5',
      large: 'w-6 h-6',
    };
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= rating ? 'fill-[#FFB81C] text-[#FFB81C]' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('search')}
            className="text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Search
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#002395] to-[#007A4D] text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-[#FFB81C] text-gray-900 hover:bg-[#FFB81C]">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium Listing
                </Badge>
                <Badge variant="outline" className="border-white text-white">
                  Verified Business
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{business.name}</h1>
              <p className="text-xl text-blue-100 mb-4">{business.tagline}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{business.location}, {business.province}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>Est. {business.founded}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span>{business.employees} employees</span>
                </div>
              </div>
            </div>
            <Card className="p-6 lg:w-80">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <StarRating rating={Math.floor(business.rating)} size="large" />
                  </div>
                  <p className="text-sm text-gray-600">
                    {business.rating} ({business.reviews} reviews)
                  </p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-[#007A4D]" />
                  <span>{business.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-[#007A4D]" />
                  <span>{business.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4 text-[#007A4D]" />
                  <span>{business.website}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-[#007A4D]" />
                  <span>{business.hours}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  className="flex-1 bg-[#007A4D] hover:bg-[#006741]"
                  onClick={() => {}}
                >
                  Contact Now
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsFavorite(!isFavorite)}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#DE3831] text-[#DE3831]' : ''}`} />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <Card>
              <div className="border-b border-gray-200">
                <div className="flex gap-4 px-6">
                  {['overview', 'reviews', 'gallery'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-4 px-2 font-medium capitalize border-b-2 transition-colors ${
                        activeTab === tab
                          ? 'border-[#002395] text-[#002395]'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3">About</h3>
                      <p className="text-gray-700 leading-relaxed">{business.description}</p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {business.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-[#007A4D] rounded-full" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Customer Reviews</h3>
                      <Button className="bg-[#002395] hover:bg-[#001a6e]">
                        Write a Review
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {reviews.map((review) => (
                        <Card key={review.id} className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold text-gray-900">{review.author}</p>
                              <p className="text-sm text-gray-500">{review.date}</p>
                            </div>
                            <StarRating rating={review.rating} size="small" />
                          </div>
                          <p className="text-gray-700 mb-3">{review.comment}</p>
                          <Button variant="ghost" size="sm" className="text-gray-600">
                            <ThumbsUp className="w-4 h-4 mr-2" />
                            Helpful ({review.helpful})
                          </Button>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'gallery' && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">Gallery</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {gallery.map((item) => (
                        <div
                          key={item.id}
                          className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:shadow-lg transition-shadow"
                        >
                          <span className="text-6xl mb-2">{item.emoji}</span>
                          <p className="text-sm font-medium text-gray-700">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Contact Form */}
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Send a Message</h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Inquiry about services" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={5} placeholder="Tell us how we can help..." />
                </div>
                <Button className="w-full bg-[#007A4D] hover:bg-[#006741]">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Map */}
            <Card className="p-4">
              <h3 className="font-semibold mb-3">Location</h3>
              <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center text-6xl mb-3">
                🗺️
              </div>
              <p className="text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                {business.location}, {business.province}
              </p>
              <Button variant="outline" className="w-full" size="sm">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Google Maps
              </Button>
            </Card>

            {/* Pricing */}
            <Card className="p-4 bg-gradient-to-br from-[#002395] to-[#007A4D] text-white">
              <h3 className="font-semibold mb-2">Pricing</h3>
              <p className="text-2xl font-bold mb-4">{business.price}</p>
              <Button className="w-full bg-white text-[#002395] hover:bg-gray-100">
                Get Quote
              </Button>
            </Card>

            {/* Similar Businesses */}
            <Card className="p-4">
              <h3 className="font-semibold mb-3">Similar Businesses</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                      <span className="text-2xl">💼</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 truncate">Business Name {i}</p>
                      <div className="flex items-center gap-1">
                        <StarRating rating={4} size="small" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
