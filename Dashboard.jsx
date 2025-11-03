import { Link } from 'react-router-dom';
import { Heart, Map, Phone, BookOpen, Baby, Activity, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const Dashboard = () => {
  const quickActions = [
    {
      title: 'Mental Health Check-In',
      description: 'Log your daily mood and stress level',
      icon: Heart,
      path: '/mental-health',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50'
    },
    {
      title: 'Find Healthcare Facilities',
      description: 'Locate nearby clinics and health workers',
      icon: Map,
      path: '/health-map',
      color: 'from-teal-500 to-cyan-500',
      bgColor: 'bg-teal-50'
    },
    {
      title: 'Request Anonymous Help',
      description: 'Get support privately and safely',
      icon: Phone,
      path: '/help-request',
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Seasonal Health Tips',
      description: 'Learn preventive care for current season',
      icon: BookOpen,
      path: '/health-tips',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'Maternal & Child Health',
      description: 'Track ANC visits and vaccinations',
      icon: Baby,
      path: '/health-tracker',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50'
    }
  ];

  const stats = [
    { label: 'Check-ins This Week', value: '5', icon: Activity, color: 'text-pink-600' },
    { label: 'Health Tips Read', value: '12', icon: BookOpen, color: 'text-amber-600' },
    { label: 'Facilities Nearby', value: '8', icon: Map, color: 'text-teal-600' },
    { label: 'Community Members', value: '1,234', icon: Users, color: 'text-purple-600' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-500 via-blue-500 to-cyan-500 rounded-2xl p-8 md:p-12 text-white shadow-xl">
        <div className="max-w-3xl">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">Welcome Back</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Your Health Journey Starts Here
          </h1>
          <p className="text-lg text-blue-50 mb-6">
            Access mental health support, find healthcare facilities, and stay informed about preventive care - all in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/mental-health">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-blue-50 shadow-lg">
                Daily Check-In
              </Button>
            </Link>
            <Link to="/help-request">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Get Help Now
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2 text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color.replace('text', 'from')}/10 to-transparent`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} to={action.path}>
                <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-lg text-gray-900">{action.title}</CardTitle>
                    <CardDescription className="text-gray-600">{action.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between group-hover:bg-gray-50">
                      Get Started
                      <TrendingUp className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Information Banner */}
      <Card className="border-none shadow-md bg-gradient-to-r from-blue-50 to-teal-50">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <Activity className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Stay Connected to Your Health</h3>
                <p className="text-sm text-gray-600">
                  Regular check-ins and preventive care can help you maintain better health and catch issues early.
                </p>
              </div>
            </div>
            <Link to="/health-tips">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white shadow-md">
                Learn More
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;