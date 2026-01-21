import { X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Label } from '@/app/components/ui/label';
import { Slider } from '@/app/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';

interface FilterPanelProps {
  onClose?: () => void;
  isMobile?: boolean;
}

export function FilterPanel({ onClose, isMobile = false }: FilterPanelProps) {
  const provinces = [
    'All Provinces',
    'Western Cape',
    'Gauteng',
    'KwaZulu-Natal',
    'Eastern Cape',
    'Limpopo',
    'Mpumalanga',
    'North West',
    'Free State',
    'Northern Cape',
  ];

  const categories = [
    'Finance & Banking',
    'E-commerce',
    'Marketing & Advertising',
    'Healthcare',
    'Education',
    'Technology',
    'Informal Services',
    'Agriculture',
    'Hospitality',
    'Transportation',
  ];

  return (
    <div className={`${isMobile ? 'fixed inset-0 bg-white z-50 overflow-y-auto' : 'bg-white rounded-lg border border-gray-200'} p-6`}>
      {isMobile && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b">
          <h2 className="text-xl font-semibold">Filters</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-6 h-6" />
          </Button>
        </div>
      )}

      <div className="space-y-6">
        {/* Province Filter */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 mb-3 block">Province</Label>
          <Select defaultValue="all">
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select province" />
            </SelectTrigger>
            <SelectContent>
              {provinces.map((province) => (
                <SelectItem key={province} value={province.toLowerCase().replace(/\s+/g, '-')}>
                  {province}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Category Filter */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 mb-3 block">Category</Label>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox id={category} />
                <Label htmlFor={category} className="text-sm text-gray-700 cursor-pointer">
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Business Type */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 mb-3 block">Business Type</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="formal" defaultChecked />
              <Label htmlFor="formal" className="text-sm text-gray-700 cursor-pointer">
                Formal Businesses
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="informal" defaultChecked />
              <Label htmlFor="informal" className="text-sm text-gray-700 cursor-pointer">
                Informal Services
              </Label>
            </div>
          </div>
        </div>

        {/* Price Range */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 mb-3 block">Price Range</Label>
          <div className="space-y-4">
            <Slider defaultValue={[0, 5000]} max={10000} step={100} className="w-full" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>R0</span>
              <span>R10,000+</span>
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 mb-3 block">Minimum Rating</Label>
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center space-x-2">
                <Checkbox id={`rating-${rating}`} />
                <Label htmlFor={`rating-${rating}`} className="text-sm text-gray-700 cursor-pointer flex items-center">
                  {rating}+ ⭐
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Only */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <Checkbox id="premium-only" />
            <Label htmlFor="premium-only" className="text-sm text-gray-700 cursor-pointer">
              Premium Listings Only
            </Label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1">
            Clear All
          </Button>
          <Button className="flex-1 bg-[#002395] hover:bg-[#001a6e]" onClick={onClose}>
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
}
