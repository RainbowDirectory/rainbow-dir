import { useState } from 'react';
import { SearchBar } from '@/app/components/SearchBar';
import { FilterPanel } from '@/app/components/FilterPanel';
import { BusinessCard, Business } from '@/app/components/BusinessCard';
import { Button } from '@/app/components/ui/button';
import { Grid, List, SlidersHorizontal } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';

interface SearchResultsProps {
  onNavigate: (page: string, data?: any) => void;
}

export function SearchResults({ onNavigate }: SearchResultsProps) {
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const mockBusinesses: Business[] = [
    {
      id: 1,
      name: 'PayFast Solutions',
      category: 'Finance',
      description: 'Leading payment gateway for South African businesses. Secure, fast, and reliable payment processing.',
      location: 'Cape Town',
      province: 'Western Cape',
      rating: 5,
      reviews: 234,
      price: 'From R299/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 2,
      name: 'Ubuntu Digital Marketing',
      category: 'Marketing',
      description: 'Transform your brand with our comprehensive digital marketing solutions tailored for SA businesses.',
      location: 'Johannesburg',
      province: 'Gauteng',
      rating: 4,
      reviews: 156,
      price: 'From R1,500/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 3,
      name: 'Mama Sbu\'s Catering',
      category: 'Informal Services',
      description: 'Authentic South African cuisine for events, meetings, and celebrations. Traditional recipes passed down.',
      location: 'Soweto',
      province: 'Gauteng',
      rating: 5,
      reviews: 89,
      price: 'From R150/person',
      isPremium: false,
      isFormal: false,
    },
    {
      id: 4,
      name: 'CloudServe SA',
      category: 'Technology',
      description: 'Enterprise cloud hosting solutions with local South African servers for optimal performance.',
      location: 'Pretoria',
      province: 'Gauteng',
      rating: 4,
      reviews: 198,
      price: 'From R499/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 5,
      name: 'Thandi\'s Craft Market',
      category: 'Informal Services',
      description: 'Beautiful handcrafted items, textiles, and traditional South African art. Support local artisans.',
      location: 'Durban',
      province: 'KwaZulu-Natal',
      rating: 5,
      reviews: 67,
      price: 'Custom pricing',
      isPremium: false,
      isFormal: false,
    },
    {
      id: 6,
      name: 'SA E-commerce Pro',
      category: 'E-commerce',
      description: 'Complete e-commerce platform designed for South African retailers. Multi-currency support.',
      location: 'Cape Town',
      province: 'Western Cape',
      rating: 4,
      reviews: 312,
      price: 'From R799/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 7,
      name: 'Mandla\'s Transport Services',
      category: 'Informal Services',
      description: 'Reliable goods transport and delivery across Gauteng. Affordable rates, on-time service.',
      location: 'Alexandra',
      province: 'Gauteng',
      rating: 4,
      reviews: 143,
      price: 'Quote on request',
      isPremium: false,
      isFormal: false,
    },
    {
      id: 8,
      name: 'Rainbow Analytics',
      category: 'Technology',
      description: 'Business intelligence and analytics platform. Make data-driven decisions with local insights.',
      location: 'Sandton',
      province: 'Gauteng',
      rating: 5,
      reviews: 89,
      price: 'From R2,500/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 9,
      name: 'Precious Hair Salon',
      category: 'Informal Services',
      description: 'Professional hair styling, braiding, and beauty services. Walk-ins welcome.',
      location: 'Khayelitsha',
      province: 'Western Cape',
      rating: 5,
      reviews: 234,
      price: 'From R80',
      isPremium: false,
      isFormal: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <SearchBar 
            onSearch={() => {}}
            onToggleFilters={() => setShowMobileFilters(!showMobileFilters)}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
            <p className="text-gray-600 mt-1">Found {mockBusinesses.length} businesses</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Desktop Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="hidden lg:flex border-gray-300"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              {showFilters ? 'Hide' : 'Show'} Filters
            </Button>

            {/* Sort */}
            <Select defaultValue="relevance">
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Most Relevant</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>

            {/* Layout Toggle */}
            <div className="hidden sm:flex border border-gray-300 rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLayout('grid')}
                className={layout === 'grid' ? 'bg-gray-100' : ''}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLayout('list')}
                className={layout === 'list' ? 'bg-gray-100' : ''}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex gap-6">
          {/* Desktop Filters Sidebar */}
          {showFilters && (
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-32">
                <FilterPanel />
              </div>
            </aside>
          )}

          {/* Results Grid/List */}
          <main className="flex-1 min-w-0">
            <div className={layout === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
              : 'space-y-4'
            }>
              {mockBusinesses.map((business) => (
                <BusinessCard
                  key={business.id}
                  business={business}
                  onViewDetails={(id) => onNavigate('business-detail', { id })}
                  layout={layout}
                />
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button
                size="lg"
                variant="outline"
                className="border-[#002395] text-[#002395] hover:bg-[#002395] hover:text-white"
              >
                Load More Results
              </Button>
              <p className="text-sm text-gray-500 mt-4">
                Showing 9 of 2,450 businesses
              </p>
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {showMobileFilters && (
        <div className="lg:hidden">
          <FilterPanel 
            isMobile={true}
            onClose={() => setShowMobileFilters(false)}
          />
        </div>
      )}
    </div>
  );
}
