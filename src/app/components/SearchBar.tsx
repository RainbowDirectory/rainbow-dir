import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';

interface SearchBarProps {
  onSearch?: () => void;
  showFilters?: boolean;
  onToggleFilters?: () => void;
  placeholder?: string;
  size?: 'default' | 'large';
}

export function SearchBar({ 
  onSearch, 
  showFilters = true, 
  onToggleFilters,
  placeholder = "Search for businesses, SaaS tools, services...",
  size = 'default'
}: SearchBarProps) {
  const isLarge = size === 'large';

  return (
    <div className={`flex flex-col sm:flex-row gap-2 ${isLarge ? 'max-w-4xl mx-auto' : 'w-full'}`}>
      <div className="flex-1 flex gap-2">
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 ${isLarge ? 'w-6 h-6' : 'w-5 h-5'}`} />
          <Input
            type="text"
            placeholder={placeholder}
            className={`${isLarge ? 'pl-12 pr-4 py-6 text-lg' : 'pl-10 pr-4'} w-full border-gray-300 focus:border-[#002395] focus:ring-[#002395]`}
          />
        </div>
        <div className="relative w-full sm:w-48">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Location"
            className={`${isLarge ? 'pl-10 pr-4 py-6' : 'pl-10 pr-4'} w-full border-gray-300 focus:border-[#002395] focus:ring-[#002395]`}
          />
        </div>
      </div>
      <div className="flex gap-2">
        {showFilters && (
          <Button
            variant="outline"
            onClick={onToggleFilters}
            className={`${isLarge ? 'py-6 px-6' : ''} border-gray-300 hover:border-[#002395] hover:text-[#002395]`}
          >
            <SlidersHorizontal className="w-5 h-5 mr-2" />
            Filters
          </Button>
        )}
        <Button
          onClick={onSearch}
          className={`${isLarge ? 'py-6 px-8 text-lg' : ''} bg-[#002395] hover:bg-[#001a6e]`}
        >
          <Search className="w-5 h-5 mr-2" />
          Search
        </Button>
      </div>
    </div>
  );
}
