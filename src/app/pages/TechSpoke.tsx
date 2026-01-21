import { SearchBar } from '@/app/components/SearchBar';
import { BusinessCard, Business } from '@/app/components/BusinessCard';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import {
  Cpu,
  Cloud,
  Smartphone,
  Database,
  Code,
  Zap,
  ArrowLeft,
  TrendingUp,
  Sparkles,
  Filter,
} from 'lucide-react';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';

interface TechSpokeProps {
  onNavigate: (page: string, data?: any) => void;
}

export function TechSpoke({ onNavigate }: TechSpokeProps) {
  const techCategories = [
    { name: 'AI & Machine Learning', icon: Cpu, color: 'from-purple-600 to-purple-800', count: 45 },
    { name: 'Cloud Services', icon: Cloud, color: 'from-blue-600 to-blue-800', count: 67 },
    { name: 'Mobile Apps', icon: Smartphone, color: 'from-green-600 to-green-800', count: 89 },
    { name: 'Databases', icon: Database, color: 'from-red-600 to-red-800', count: 34 },
    { name: 'Development Tools', icon: Code, color: 'from-yellow-600 to-yellow-800', count: 56 },
    { name: 'APIs & Integration', icon: Zap, color: 'from-indigo-600 to-indigo-800', count: 42 },
  ];

  const techBusinesses: Business[] = [
    {
      id: 4,
      name: 'CloudServe SA',
      category: 'Cloud Services',
      description: 'Enterprise cloud hosting solutions with local South African servers for optimal performance and data sovereignty.',
      location: 'Pretoria',
      province: 'Gauteng',
      rating: 4,
      reviews: 198,
      price: 'From R499/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 8,
      name: 'Rainbow Analytics',
      category: 'AI & Analytics',
      description: 'Business intelligence and analytics platform powered by AI. Make data-driven decisions with local insights.',
      location: 'Sandton',
      province: 'Gauteng',
      rating: 5,
      reviews: 89,
      price: 'From R2,500/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 10,
      name: 'SA Mobile Dev Studio',
      category: 'Mobile Development',
      description: 'Custom mobile app development for iOS and Android. Specializing in fintech and e-commerce solutions.',
      location: 'Cape Town',
      province: 'Western Cape',
      rating: 5,
      reviews: 156,
      price: 'Custom pricing',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 11,
      name: 'Ubuntu API Gateway',
      category: 'APIs',
      description: 'Secure API management and integration platform. Connect your systems seamlessly with enterprise-grade security.',
      location: 'Johannesburg',
      province: 'Gauteng',
      rating: 4,
      reviews: 112,
      price: 'From R799/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 12,
      name: 'Mzansi Code Academy',
      category: 'Development Tools',
      description: 'Online platform for learning web development, mobile apps, and data science. South African curriculum.',
      location: 'Durban',
      province: 'KwaZulu-Natal',
      rating: 5,
      reviews: 234,
      price: 'From R299/mo',
      isPremium: false,
      isFormal: true,
    },
    {
      id: 13,
      name: 'AfriDB Solutions',
      category: 'Database',
      description: 'Managed database services with local support. PostgreSQL, MongoDB, and Redis hosting.',
      location: 'Cape Town',
      province: 'Western Cape',
      rating: 4,
      reviews: 87,
      price: 'From R399/mo',
      isPremium: true,
      isFormal: true,
    },
  ];

  const aiFilters = [
    'Machine Learning',
    'Natural Language Processing',
    'Computer Vision',
    'Predictive Analytics',
    'Chatbots & Conversational AI',
  ];

  const deploymentModels = [
    'Cloud-based',
    'On-premise',
    'Hybrid',
    'SaaS',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tech-Themed Header */}
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="text-white hover:bg-white/10 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Main Hub
          </Button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Cpu className="w-10 h-10 text-white" />
            </div>
            <div>
              <Badge className="bg-purple-500 hover:bg-purple-500 mb-2">
                <Sparkles className="w-3 h-3 mr-1" />
                Specialized Hub
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold">Tech & SaaS Hub</h1>
            </div>
          </div>
          
          <p className="text-xl text-purple-100 mb-8 max-w-2xl">
            Discover South Africa's cutting-edge technology solutions, SaaS platforms, and digital innovation.
            From AI to cloud services, find the tools to power your business.
          </p>

          <SearchBar 
            onSearch={() => {}}
            size="large"
            showFilters={false}
            placeholder="Search for tech tools, SaaS platforms, APIs..."
          />

          {/* Tech Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Tech Companies', value: '189+' },
              { label: 'SaaS Tools', value: '245+' },
              { label: 'APIs Listed', value: '67+' },
              { label: 'Avg. Rating', value: '4.7⭐' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-purple-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Technology Categories</h2>
          <p className="text-gray-600">Browse by technology type</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techCategories.map((category) => (
            <Card
              key={category.name}
              className="p-6 hover:shadow-xl transition-all cursor-pointer group border-gray-200"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">{category.name}</h3>
              <p className="text-xs text-gray-500">{category.count} tools</p>
            </Card>
          ))}
        </div>
      </section>

      {/* AI-Specific Filters Section */}
      <section className="bg-gradient-to-r from-purple-50 to-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">AI-Powered Filters</h2>
            <Badge className="bg-purple-600 hover:bg-purple-600">New</Badge>
          </div>
          
          <Card className="p-6 mb-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  AI Capabilities
                </Label>
                <div className="space-y-2">
                  {aiFilters.map((filter) => (
                    <div key={filter} className="flex items-center space-x-2">
                      <Checkbox id={filter} />
                      <Label htmlFor={filter} className="text-sm text-gray-700 cursor-pointer">
                        {filter}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Cloud className="w-4 h-4" />
                  Deployment Model
                </Label>
                <div className="space-y-2">
                  {deploymentModels.map((model) => (
                    <div key={model} className="flex items-center space-x-2">
                      <Checkbox id={model} />
                      <Label htmlFor={model} className="text-sm text-gray-700 cursor-pointer">
                        {model}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Tech Listings */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Tech Solutions</h2>
            <p className="text-gray-600">Top-rated technology platforms and tools</p>
          </div>
          <Button
            variant="outline"
            onClick={() => onNavigate('search')}
            className="hidden md:flex border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white"
          >
            View All
            <TrendingUp className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techBusinesses.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
              onViewDetails={(id) => onNavigate('business-detail', { id })}
            />
          ))}
        </div>
      </section>

      {/* Tech Hub CTA */}
      <section className="bg-gradient-to-r from-purple-900 to-blue-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Cpu className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Are you building the next big tech solution?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            List your SaaS platform or technology service on the Tech Hub and reach thousands of businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onNavigate('business-dashboard')}
              className="bg-purple-500 hover:bg-purple-600 text-lg px-8"
            >
              List Your Tech Business
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('home')}
              className="border-white text-white hover:bg-white hover:text-purple-900 text-lg px-8"
            >
              Explore Other Hubs
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Hint */}
      <section className="bg-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">
            <strong>💡 Tip:</strong> This is a specialized spoke of Rainbow Directory Hub. 
            <button 
              onClick={() => onNavigate('home')}
              className="text-purple-600 hover:underline ml-1 font-semibold"
            >
              Return to the main hub
            </button> to explore other sectors like Finance, E-commerce, and Informal Services.
          </p>
        </div>
      </section>
    </div>
  );
}
