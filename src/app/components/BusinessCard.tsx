import { MapPin, Star, Heart, ExternalLink } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Card } from '@/app/components/ui/card';
import { useState } from 'react';

export interface Business {
  id: number;
  name: string;
  category: string;
  description: string;
  location: string;
  province: string;
  rating: number;
  reviews: number;
  price?: string;
  isPremium?: boolean;
  isFormal?: boolean;
  image?: string;
  website?: string;
}

interface BusinessCardProps {
  business: Business;
  onViewDetails: (id: number) => void;
  layout?: 'grid' | 'list';
}

export function BusinessCard({ business, onViewDetails, layout = 'grid' }: BusinessCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
          }`}
        />
      ))}
      <span className="text-xs text-gray-500 ml-1">({business.reviews})</span>
    </div>
  );

  if (layout === 'list') {
    return (
      <Card className="p-4 hover:shadow-md transition-shadow border border-gray-100 rounded-xl">
        <div className="flex gap-4">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-50 to-red-50 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
            {business.image ? (
              <img src={business.image} alt={business.name} className="w-full h-full object-cover rounded-xl" />
            ) : (
              <span className="text-3xl">🏪</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{business.name}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFavorite(!isFavorite);
                }}
                className="p-1 h-auto"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-300'}`} />
              </Button>
            </div>
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100 text-xs mb-2">{business.category}</Badge>
            <StarRating rating={business.rating} />
            <p className="text-xs text-gray-500 mt-1 line-clamp-1">{business.description}</p>
            <div className="flex items-center justify-between mt-2">
              {business.price && (
                <span className="text-sm font-semibold text-red-500">{business.price}</span>
              )}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => business.website && window.open(business.website, '_blank')}
                className="text-red-500 hover:text-red-600 p-0 h-auto text-xs"
              >
                Visit Site
                <ExternalLink className="w-3 h-3 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className="overflow-hidden hover:shadow-lg transition-all border border-gray-100 rounded-2xl cursor-pointer"
      onClick={() => business.website && window.open(business.website, '_blank')}
    >
      <div className="relative h-40 bg-gradient-to-br from-pink-50 to-red-50 flex items-center justify-center">
        {business.image ? (
          <img src={business.image} alt={business.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-5xl">🏪</span>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white rounded-full p-2 h-auto shadow-sm"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </Button>
        {business.isPremium && (
          <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 text-xs">
            Featured
          </Badge>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100 text-xs">{business.category}</Badge>
        </div>
        <h3 className="font-semibold text-gray-900 mb-1">{business.name}</h3>
        <div className="flex items-center text-xs text-gray-500 mb-2">
          <MapPin className="w-3 h-3 mr-1" />
          {business.location}
        </div>
        <StarRating rating={business.rating} />
        <p className="text-xs text-gray-500 mt-2 line-clamp-2">{business.description}</p>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          {business.price && (
            <span className="font-semibold text-red-500 text-sm">{business.price}</span>
          )}
          <Button
            size="sm"
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-xs ml-auto rounded-full px-4"
            onClick={(e) => {
              e.stopPropagation();
              business.website && window.open(business.website, '_blank');
            }}
          >
            Visit
            <ExternalLink className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
