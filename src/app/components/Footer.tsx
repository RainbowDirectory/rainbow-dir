import { Mail, MapPin, Phone } from 'lucide-react';
import { usePortal } from '@/app/contexts/PortalContext';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { isEntrepreneur } = usePortal();

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xs">RD</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Rainbow Directory</h3>
                <span className="text-xs text-gray-500">South Africa 🇿🇦</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              Discover and support local businesses across South Africa. Connecting communities with vibrant entrepreneurs.
            </p>
            <p className="text-xs text-[#007749] mt-2 font-medium">
              Proudly Supporting South African Small Businesses
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('search')}
                  className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                >
                  Search Businesses
                </button>
              </li>
              {/* Only show Add Business link for entrepreneurs */}
              {isEntrepreneur && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('business-dashboard')}
                    className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                  >
                    Add Business
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('user-dashboard')}
                  className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                >
                  My Profile
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Contact Us</h4>
            <div className="space-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-400" />
                <span>Johannesburg, Gauteng, South Africa</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-400" />
                <span>support@rainbowdirectory.co.za</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-400" />
                <span>+27 11 000 0000</span>
              </div>
            </div>
            {/* SA Provinces served */}
            <div className="mt-4">
              <p className="text-xs text-gray-400">Serving all 9 provinces:</p>
              <p className="text-xs text-gray-500 mt-1">
                Gauteng • Western Cape • KwaZulu-Natal • Eastern Cape • Free State • Limpopo • Mpumalanga • North West • Northern Cape
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-100 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © 2026 Rainbow Directory. Made with 🇿🇦 in South Africa.
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Supporting local businesses and entrepreneurs since 2024
          </p>
        </div>
      </div>
    </footer>
  );
}
