import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';
import { AnnotationBadge } from '@/app/components/AnnotationBadge';
import {
  Plus,
  Edit,
  BarChart3,
  Crown,
  Eye,
  MousePointerClick,
  TrendingUp,
  Star,
  DollarSign,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BusinessDashboardProps {
  onNavigate: (page: string, data?: any) => void;
}

export function BusinessDashboard({ onNavigate }: BusinessDashboardProps) {
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const analyticsData = [
    { name: 'Mon', views: 120, clicks: 45 },
    { name: 'Tue', views: 150, clicks: 62 },
    { name: 'Wed', views: 180, clicks: 78 },
    { name: 'Thu', views: 220, clicks: 95 },
    { name: 'Fri', views: 280, clicks: 125 },
    { name: 'Sat', views: 190, clicks: 82 },
    { name: 'Sun', views: 160, clicks: 68 },
  ];

  const stats = [
    { label: 'Total Views', value: '1,847', change: '+12%', icon: Eye, color: 'text-blue-600' },
    { label: 'Profile Clicks', value: '342', change: '+8%', icon: MousePointerClick, color: 'text-green-600' },
    { label: 'Avg. Rating', value: '4.8', change: '+0.2', icon: Star, color: 'text-yellow-600' },
    { label: 'Total Reviews', value: '127', change: '+15', icon: Users, color: 'text-purple-600' },
  ];

  const provinces = [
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
    <div className="min-h-screen bg-gray-50">
      {/* Developer Annotations */}
      <AnnotationBadge
        title="Business Dashboard Features"
        notes={[
          'Analytics: Recharts for graphs',
          'Backend: Track views/clicks in DB',
          'Premium modal: Stripe/PayFast integration',
          'Form validation: React Hook Form',
          'Image upload: Cloudinary/AWS S3',
          'Monetization: Freemium model R99/mo',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Dashboard</h1>
              <p className="text-gray-600">Manage your listings and track performance</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowPremiumModal(true)}
                className="border-[#FFB81C] text-[#FFB81C] hover:bg-[#FFB81C] hover:text-gray-900"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade to Premium
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="listings">
              <Edit className="w-4 h-4 mr-2" />
              My Listings
            </TabsTrigger>
            <TabsTrigger value="add-listing">
              <Plus className="w-4 h-4 mr-2" />
              Add Listing
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </Card>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Weekly Views</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="views" stroke="#002395" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Weekly Clicks</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="clicks" fill="#007A4D" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'New review received', time: '2 hours ago', type: 'review' },
                  { action: 'Profile viewed 45 times', time: '1 day ago', type: 'view' },
                  { action: 'Contact form submitted', time: '2 days ago', type: 'contact' },
                  { action: 'Listing updated', time: '5 days ago', type: 'update' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-0">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      {activity.type === 'review' && <Star className="w-5 h-5 text-[#FFB81C]" />}
                      {activity.type === 'view' && <Eye className="w-5 h-5 text-[#002395]" />}
                      {activity.type === 'contact' && <Users className="w-5 h-5 text-[#007A4D]" />}
                      {activity.type === 'update' && <Edit className="w-5 h-5 text-gray-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* My Listings Tab */}
          <TabsContent value="listings" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Listings</h2>
                <p className="text-gray-600 mt-1">Manage and edit your business listings</p>
              </div>
              <Button className="bg-[#002395] hover:bg-[#001a6e]">
                <Plus className="w-4 h-4 mr-2" />
                Add New Listing
              </Button>
            </div>

            <Card className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                  <span className="text-6xl">📊</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold text-gray-900">PayFast Solutions</h3>
                        <Badge className="bg-[#FFB81C] text-gray-900 hover:bg-[#FFB81C]">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                      <Badge className="bg-[#007A4D] hover:bg-[#007A4D]">Finance</Badge>
                    </div>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                  <p className="text-gray-600 mb-4">Leading payment gateway for South African businesses.</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Views</p>
                      <p className="text-lg font-semibold text-gray-900">1,847</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Clicks</p>
                      <p className="text-lg font-semibold text-gray-900">342</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Rating</p>
                      <p className="text-lg font-semibold text-gray-900">4.8 ⭐</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Reviews</p>
                      <p className="text-lg font-semibold text-gray-900">234</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Add Listing Tab */}
          <TabsContent value="add-listing" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Add New Business Listing</h2>
              <p className="text-gray-600 mt-1">Fill in the details to create your listing</p>
            </div>

            <Card className="p-6">
              <form className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="business-name">Business Name *</Label>
                      <Input id="business-name" placeholder="Enter your business name" />
                    </div>
                    <div>
                      <Label htmlFor="tagline">Tagline</Label>
                      <Input id="tagline" placeholder="Short description of your business" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category">Category *</Label>
                        <Select>
                          <SelectTrigger id="category">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat.toLowerCase()}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="business-type">Business Type *</Label>
                        <Select>
                          <SelectTrigger id="business-type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="formal">Formal Business</SelectItem>
                            <SelectItem value="informal">Informal Service</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        rows={5}
                        placeholder="Describe your business, services, and what makes you unique..."
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold mb-4">Location & Contact</h3>
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input id="city" placeholder="e.g., Cape Town" />
                      </div>
                      <div>
                        <Label htmlFor="province">Province *</Label>
                        <Select>
                          <SelectTrigger id="province">
                            <SelectValue placeholder="Select province" />
                          </SelectTrigger>
                          <SelectContent>
                            {provinces.map((province) => (
                              <SelectItem key={province} value={province.toLowerCase()}>
                                {province}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" type="tel" placeholder="+27 XX XXX XXXX" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" type="email" placeholder="contact@yourbusiness.co.za" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="website">Website</Label>
                        <Input id="website" placeholder="www.yourbusiness.co.za" />
                      </div>
                      <div>
                        <Label htmlFor="hours">Business Hours</Label>
                        <Input id="hours" placeholder="Mon-Fri: 9AM - 5PM" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold mb-4">Pricing</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Starting Price</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">R</span>
                        <Input id="price" type="number" className="pl-8" placeholder="299" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="price-model">Pricing Model</Label>
                      <Select>
                        <SelectTrigger id="price-model">
                          <SelectValue placeholder="Select model" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="monthly">Per Month</SelectItem>
                          <SelectItem value="annually">Per Year</SelectItem>
                          <SelectItem value="one-time">One-time</SelectItem>
                          <SelectItem value="custom">Custom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button type="button" variant="outline" className="flex-1">
                    Save as Draft
                  </Button>
                  <Button type="submit" className="flex-1 bg-[#007A4D] hover:bg-[#006741]">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Publish Listing
                  </Button>
                </div>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Premium Upgrade Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="text-center mb-8">
                <Crown className="w-16 h-16 text-[#FFB81C] mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Upgrade to Premium</h2>
                <p className="text-gray-600">Get more visibility and features for your business</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Free Plan */}
                <Card className="p-6 border-2 border-gray-200">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold mb-2">Free</h3>
                    <div className="text-3xl font-bold mb-2">R0</div>
                    <p className="text-sm text-gray-600">Basic listing</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Basic business listing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Standard search visibility</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Customer reviews</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-400">
                      <div className="w-5 h-5" />
                      <span className="text-sm">Priority placement</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-400">
                      <div className="w-5 h-5" />
                      <span className="text-sm">Advanced analytics</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-400">
                      <div className="w-5 h-5" />
                      <span className="text-sm">Premium badge</span>
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full" disabled>
                    Current Plan
                  </Button>
                </Card>

                {/* Premium Plan */}
                <Card className="p-6 border-2 border-[#FFB81C] bg-gradient-to-br from-[#FFB81C]/5 to-white relative">
                  <Badge className="absolute top-4 right-4 bg-[#FFB81C] text-gray-900 hover:bg-[#FFB81C]">
                    Most Popular
                  </Badge>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold mb-2">Premium</h3>
                    <div className="text-3xl font-bold mb-2">
                      R99
                      <span className="text-lg text-gray-600">/month</span>
                    </div>
                    <p className="text-sm text-gray-600">Everything you need to grow</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium">Everything in Free, plus:</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Priority search placement</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Featured on homepage</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Advanced analytics dashboard</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Premium badge & verification</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-sm">Priority customer support</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-[#FFB81C] hover:bg-[#e69900] text-gray-900">
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade Now
                  </Button>
                </Card>
              </div>

              <div className="text-center">
                <Button variant="ghost" onClick={() => setShowPremiumModal(false)}>
                  Maybe Later
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}