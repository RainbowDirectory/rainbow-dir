import { BusinessCard, Business } from '@/app/components/BusinessCard';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Heart, User, Bell, Settings, Star, TrendingUp, ChevronRight } from 'lucide-react';

interface UserDashboardProps {
  onNavigate: (page: string, data?: any) => void;
}

export function UserDashboard({ onNavigate }: UserDashboardProps) {
  const favoriteBusinesses: Business[] = [
    {
      id: 1,
      name: 'PayFast Solutions',
      category: 'Finance',
      description: 'Leading payment gateway for South African businesses.',
      location: 'Cape Town',
      province: 'Western Cape',
      rating: 5,
      reviews: 234,
      price: 'From R299/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 3,
      name: 'Mama Sbu\'s Catering',
      category: 'Informal Services',
      description: 'Authentic South African cuisine for events and celebrations.',
      location: 'Soweto',
      province: 'Gauteng',
      rating: 5,
      reviews: 89,
      price: 'From R150/person',
      isPremium: false,
      isFormal: false,
    },
  ];

  const recommendations: Business[] = [
    {
      id: 4,
      name: 'CloudServe SA',
      category: 'Technology',
      description: 'Enterprise cloud hosting solutions with local SA servers.',
      location: 'Pretoria',
      province: 'Gauteng',
      rating: 4,
      reviews: 198,
      price: 'From R499/mo',
      isPremium: true,
      isFormal: true,
    },
    {
      id: 6,
      name: 'SA E-commerce Pro',
      category: 'E-commerce',
      description: 'Complete e-commerce platform for South African retailers.',
      location: 'Cape Town',
      province: 'Western Cape',
      rating: 4,
      reviews: 312,
      price: 'From R799/mo',
      isPremium: true,
      isFormal: true,
    },
  ];

  const recentActivity = [
    { id: 1, action: 'Added to favorites', business: 'PayFast Solutions', date: '2 days ago' },
    { id: 2, action: 'Viewed', business: 'Ubuntu Digital Marketing', date: '5 days ago' },
    { id: 3, action: 'Left a review for', business: 'Mama Sbu\'s Catering', date: '1 week ago' },
    { id: 4, action: 'Contacted', business: 'CloudServe SA', date: '2 weeks ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <Avatar className="w-24 h-24">
              <AvatarImage src="" />
              <AvatarFallback className="bg-gradient-to-br from-[#002395] to-[#007A4D] text-white text-2xl">
                TN
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Themba Ndlovu</h1>
              <p className="text-gray-600 mb-3">themba.ndlovu@email.com</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#DE3831]" />
                  <span>{favoriteBusinesses.length} Favorites</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#FFB81C]" />
                  <span>12 Reviews</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#007A4D]" />
                  <span>Member since 2024</span>
                </div>
              </div>
            </div>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="favorites" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="favorites" className="gap-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Favorites</span>
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">For You</span>
            </TabsTrigger>
            <TabsTrigger value="activity" className="gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Activity</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Favorites</h2>
                <p className="text-gray-600 mt-1">Businesses you've saved for later</p>
              </div>
              <Button variant="outline" onClick={() => onNavigate('search')}>
                Browse More
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            {favoriteBusinesses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteBusinesses.map((business) => (
                  <BusinessCard
                    key={business.id}
                    business={business}
                    onViewDetails={(id) => onNavigate('business-detail', { id })}
                  />
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No favorites yet</h3>
                <p className="text-gray-600 mb-6">Start saving businesses you're interested in</p>
                <Button onClick={() => onNavigate('search')} className="bg-[#002395] hover:bg-[#001a6e]">
                  Explore Businesses
                </Button>
              </Card>
            )}
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Recommended For You</h2>
              <p className="text-gray-600 mt-1">Based on your interests and activity</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((business) => (
                <BusinessCard
                  key={business.id}
                  business={business}
                  onViewDetails={(id) => onNavigate('business-detail', { id })}
                />
              ))}
            </div>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
              <p className="text-gray-600 mt-1">Your interactions and history</p>
            </div>
            <Card className="divide-y divide-gray-200">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-900">
                        <span className="text-gray-600">{activity.action}</span>{' '}
                        <button
                          onClick={() => onNavigate('business-detail', { id: 1 })}
                          className="font-semibold text-[#002395] hover:underline"
                        >
                          {activity.business}
                        </button>
                      </p>
                      <p className="text-sm text-gray-500 mt-1">{activity.date}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>
              <p className="text-gray-600 mt-1">Manage your profile and preferences</p>
            </div>
            
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="Themba" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Ndlovu" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="themba.ndlovu@email.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" defaultValue="+27 82 123 4567" />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" defaultValue="Johannesburg, Gauteng" />
                </div>
                <Button className="bg-[#007A4D] hover:bg-[#006741]">
                  Save Changes
                </Button>
              </form>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-600">Receive updates about your activity</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">New Recommendations</p>
                    <p className="text-sm text-gray-600">Get notified about businesses you might like</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Marketing Updates</p>
                    <p className="text-sm text-gray-600">Receive news and special offers</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" />
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
