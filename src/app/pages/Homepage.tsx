import { SearchBar } from '@/app/components/SearchBar';
import { BusinessCard, Business } from '@/app/components/BusinessCard';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import {
  Cake,
  Flame,
  Sparkles,
  ChevronRight,
  MapPin,
  Star,
  Search,
  Filter,
  Bell
} from 'lucide-react';

interface HomepageProps {
  onNavigate: (page: string, data?: any) => void;
}

export function Homepage({ onNavigate }: HomepageProps) {
  const categories = [
    { name: 'Food & Bakery', icon: Cake, color: 'bg-red-50', iconColor: 'text-red-500', count: 45 },
    { name: 'Gas & Energy', icon: Flame, color: 'bg-orange-50', iconColor: 'text-orange-500', count: 32 },
    { name: 'Home & Cleaning', icon: Sparkles, color: 'bg-pink-50', iconColor: 'text-pink-500', count: 67 },
    { name: 'All Services', icon: Search, color: 'bg-gray-50', iconColor: 'text-gray-500', count: 144 },
  ];

  const featuredBusinesses: Business[] = [
    {
      id: 1,
      name: 'Monate Cakes',
      category: 'Food & Bakery',
      description: 'Delicious homemade cakes for all occasions. Custom designs, fresh ingredients, made with love.',
      location: 'South Africa',
      province: 'Gauteng',
      rating: 5,
      reviews: 89,
      price: 'Custom Pricing',
      isPremium: true,
      isFormal: true,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
      website: 'https://monate-cakes.github.io/',
    },
    {
      id: 2,
      name: 'OxyGas',
      category: 'Gas & Energy',
      description: 'Reliable gas supply for homes and businesses. Fast delivery, competitive prices, safety guaranteed.',
      location: 'South Africa',
      province: 'Gauteng',
      rating: 5,
      reviews: 156,
      price: 'From R150',
      isPremium: true,
      isFormal: true,
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop',
      website: 'https://www.oxygas.co.za/',
    },
    {
      id: 3,
      name: 'CollyWash',
      category: 'Home & Cleaning',
      description: 'Premium handmade washing soaps for your home. Natural ingredients, eco-friendly, gentle on hands.',
      location: 'South Africa',
      province: 'Gauteng',
      rating: 5,
      reviews: 72,
      price: 'From R45',
      isPremium: true,
      isFormal: true,
      image: 'https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?w=400&h=300&fit=crop',
      website: 'https://www.collywash.co.za/',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section with Pink Gradient */}
      <section className="bg-gradient-to-b from-pink-50 to-white px-4 pt-6 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Location & Profile Row */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Current Location</p>
                <p className="font-medium text-gray-900">South Africa</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="w-5 h-5 text-gray-600" />
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-pink-500 rounded-full" />
            </div>
          </div>

          {/* Welcome Message */}
          <div className="bg-pink-100/80 rounded-2xl p-6 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">
              <span className="text-red-500">Hello!</span>{' '}
              <span className="text-gray-900">Welcome</span>{' '}
              <span className="text-2xl">👋</span>
            </h1>
            <p className="text-gray-600 mt-1">Find local businesses near you</p>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <div className="flex items-center bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search businesses here"
                className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                onFocus={() => onNavigate('search')}
              />
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => onNavigate('search')}
              >
                <Filter className="w-5 h-5 text-gray-600" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Categories</h2>
            <Button
              variant="link"
              className="text-red-500 p-0 h-auto"
              onClick={() => onNavigate('search')}
            >
              View All
            </Button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((category) => (
              <Card
                key={category.name}
                className={`p-4 ${category.color} border-0 hover:shadow-md transition-all cursor-pointer text-center`}
                onClick={() => onNavigate('search', { category: category.name })}
              >
                <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <category.icon className={`w-6 h-6 ${category.iconColor}`} />
                </div>
                <p className="text-xs font-medium text-gray-700 truncate">{category.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Featured Businesses</h2>
            <Button
              variant="link"
              className="text-red-500 p-0 h-auto"
              onClick={() => onNavigate('search')}
            >
              View More
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredBusinesses.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                onViewDetails={(id) => onNavigate('business-detail', { id, business })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Files Style Section */}
      <section className="px-4 py-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Links</h2>
          </div>
          <div className="space-y-3">
            {featuredBusinesses.map((business) => (
              <Card
                key={business.id}
                className="p-4 border border-gray-100 hover:shadow-md transition-all cursor-pointer"
                onClick={() => window.open(business.website, '_blank')}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-red-100 rounded-xl flex items-center justify-center">
                    {business.category === 'Food & Bakery' && <Cake className="w-6 h-6 text-red-500" />}
                    {business.category === 'Gas & Energy' && <Flame className="w-6 h-6 text-orange-500" />}
                    {business.category === 'Home & Cleaning' && <Sparkles className="w-6 h-6 text-pink-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900">{business.name}</h3>
                    <p className="text-sm text-gray-500 truncate">{business.website}</p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">{business.rating}.0</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <Card className="bg-gradient-to-r from-red-500 to-pink-500 border-0 p-6 text-white text-center rounded-2xl">
            <h3 className="text-xl font-bold mb-2">Want to list your business?</h3>
            <p className="text-white/80 mb-4">Join our directory and reach more customers</p>
            <Button
              className="bg-white text-red-500 hover:bg-gray-100"
              onClick={() => onNavigate('business-dashboard')}
            >
              Get Started
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
