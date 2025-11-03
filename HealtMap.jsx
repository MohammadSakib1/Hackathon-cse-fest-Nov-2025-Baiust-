import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { healthFacilities } from '../mock';
import { Map, MapPin, Phone, Navigation, Search, Filter, Building, Heart } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const HealthMap = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedFacility, setSelectedFacility] = useState(null);

  const facilityTypes = ['all', 'Community Clinic', 'Upazila Health Complex', 'NGO Center', 'Pharmacy', 'CHW Contact Point'];

  const filteredFacilities = healthFacilities.filter(facility => {
    const matchesSearch = 
      facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.landmark.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.upazila.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || facility.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const getTypeColor = (type) => {
    const colors = {
      'Community Clinic': 'bg-teal-100 text-teal-700',
      'Upazila Health Complex': 'bg-blue-100 text-blue-700',
      'NGO Center': 'bg-purple-100 text-purple-700',
      'Pharmacy': 'bg-green-100 text-green-700',
      'CHW Contact Point': 'bg-pink-100 text-pink-700'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Map className="w-8 h-8 text-teal-600" />
          <h1 className="text-3xl font-bold text-gray-900">Community Health Map</h1>
        </div>
        <p className="text-gray-600">
          Find nearby healthcare facilities, clinics, and community health workers in your area.
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="border-none shadow-md">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search by name, landmark, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter */}
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <SelectValue placeholder="Filter by type" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {facilityTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === 'all' ? 'All Facilities' : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Results count */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Found <span className="font-semibold text-teal-600">{filteredFacilities.length}</span> facilities nearby
            </p>
            <Badge className="bg-teal-100 text-teal-700 border-0">
              <MapPin className="w-3 h-3 mr-1" />
              Within 5 km
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Map Placeholder */}
      <Card className="border-none shadow-md overflow-hidden">
        <div className="relative h-64 bg-gradient-to-br from-teal-100 via-blue-100 to-cyan-100">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2">
              <Map className="w-16 h-16 mx-auto text-teal-600 opacity-50" />
              <p className="text-gray-600 font-medium">Interactive Map View</p>
              <p className="text-sm text-gray-500">Map functionality will be available soon</p>
            </div>
          </div>
          {/* Mock location markers */}
          <div className="absolute top-20 left-1/4 animate-bounce">
            <MapPin className="w-8 h-8 text-red-500 drop-shadow-lg" />
          </div>
          <div className="absolute top-32 right-1/3 animate-bounce" style={{ animationDelay: '0.2s' }}>
            <MapPin className="w-8 h-8 text-blue-500 drop-shadow-lg" />
          </div>
          <div className="absolute bottom-20 left-1/2 animate-bounce" style={{ animationDelay: '0.4s' }}>
            <MapPin className="w-8 h-8 text-green-500 drop-shadow-lg" />
          </div>
        </div>
      </Card>

      {/* Facilities List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          <Building className="w-5 h-5 text-teal-600" />
          Healthcare Facilities
        </h2>

        {filteredFacilities.length === 0 ? (
          <Card className="border-none shadow-md">
            <CardContent className="p-12 text-center">
              <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-600">No facilities found matching your search.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('all');
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredFacilities.map((facility) => (
              <Card
                key={facility.id}
                className={`border-none shadow-md hover:shadow-lg transition-all cursor-pointer ${
                  selectedFacility?.id === facility.id ? 'ring-2 ring-teal-500' : ''
                }`}
                onClick={() => setSelectedFacility(facility)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{facility.name}</CardTitle>
                      <Badge className={`${getTypeColor(facility.type)} border-0`}>
                        {facility.type}
                      </Badge>
                    </div>
                    {facility.available && (
                      <Badge className="bg-green-100 text-green-700 border-0">
                        Open
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Location */}
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700 font-medium">{facility.upazila}, {facility.union}</p>
                      <p className="text-gray-500 italic">{facility.landmark}</p>
                    </div>
                  </div>

                  {/* Distance */}
                  <div className="flex items-center gap-2 text-sm">
                    <Navigation className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 font-medium">{facility.distance} away</span>
                  </div>

                  {/* Services */}
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-2">Services Available:</p>
                    <div className="flex flex-wrap gap-1">
                      {facility.services.map((service, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs border-teal-200 text-teal-700">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`tel:${facility.phone}`, '_self');
                      }}
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-teal-300 text-teal-700 hover:bg-teal-50"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Help Section */}
      <Card className="border-none shadow-md bg-gradient-to-r from-blue-50 to-teal-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Heart className="w-6 h-6 text-teal-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Can't Find What You're Looking For?</h3>
              <p className="text-sm text-gray-600 mb-3">
                If you need immediate mental health support or can't locate a facility, we can help connect you anonymously.
              </p>
              <Button variant="outline" className="border-teal-300 text-teal-700 hover:bg-teal-50">
                Request Anonymous Help
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HealthMap;