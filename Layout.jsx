import { Outlet, Link, useLocation } from 'react-router-dom';
import { Heart, Activity, Map, Phone, BookOpen, Baby, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

const Layout = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', path: '/', icon: Activity },
    { name: 'Mental Health', path: '/mental-health', icon: Heart },
    { name: 'Health Map', path: '/health-map', icon: Map },
    { name: 'Help Request', path: '/help-request', icon: Phone },
    { name: 'Health Tips', path: '/health-tips', icon: BookOpen },
    { name: 'Health Tracker', path: '/health-tracker', icon: Baby }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-green-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-teal-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-lg shadow-md group-hover:shadow-lg transition-shadow">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  ShasthoSheba
                </h1>
                <p className="text-xs text-gray-500">Community Health Navigator</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      active
                        ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-md'
                        : 'text-gray-600 hover:bg-teal-50 hover:text-teal-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-teal-100 bg-white">
            <nav className="px-4 py-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      active
                        ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-md'
                        : 'text-gray-600 hover:bg-teal-50 hover:text-teal-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-teal-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p className="font-medium text-teal-700">ShasthoSheba - Community Health Navigator</p>
            <p className="mt-1">Improving healthcare access for rural Bangladesh</p>
            <p className="mt-2 text-xs text-gray-500">© 2025 ShasthoSheba. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;