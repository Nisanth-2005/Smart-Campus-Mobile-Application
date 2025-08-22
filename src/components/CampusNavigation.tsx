import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { 
  ArrowLeft, 
  Search, 
  MapPin, 
  Navigation, 
  Clock,
  Accessibility,
  Building,
  GraduationCap,
  Coffee,
  BookOpen,
  Home,
  Car
} from 'lucide-react';

const campusLocations = [
  {
    id: 1,
    name: 'Central Library',
    category: 'Academic',
    icon: BookOpen,
    coordinates: { x: 150, y: 200 },
    description: '24/7 study space with digital resources',
    accessible: true,
    estimatedTime: '5 min walk'
  },
  {
    id: 2,
    name: 'Computer Science Building',
    category: 'Academic',
    icon: GraduationCap,
    coordinates: { x: 250, y: 150 },
    description: 'Labs, classrooms, and faculty offices',
    accessible: true,
    estimatedTime: '8 min walk'
  },
  {
    id: 3,
    name: 'Main Cafeteria',
    category: 'Dining',
    icon: Coffee,
    coordinates: { x: 200, y: 250 },
    description: 'Multiple food courts and dining options',
    accessible: true,
    estimatedTime: '3 min walk'
  },
  {
    id: 4,
    name: 'Student Hostel A',
    category: 'Housing',
    icon: Home,
    coordinates: { x: 100, y: 300 },
    description: 'Residential accommodation',
    accessible: false,
    estimatedTime: '12 min walk'
  },
  {
    id: 5,
    name: 'Sports Complex',
    category: 'Recreation',
    icon: Building,
    coordinates: { x: 300, y: 200 },
    description: 'Gym, courts, and fitness facilities',
    accessible: true,
    estimatedTime: '10 min walk'
  },
  {
    id: 6,
    name: 'Main Gate',
    category: 'Entry',
    icon: Car,
    coordinates: { x: 50, y: 100 },
    description: 'Primary campus entrance',
    accessible: true,
    estimatedTime: '15 min walk'
  }
];

const quickDestinations = [
  { name: 'My Next Class', location: 'CS Building - Room 301', time: '10 min' },
  { name: 'Library', location: 'Central Library', time: '5 min' },
  { name: 'Cafeteria', location: 'Main Cafeteria', time: '3 min' },
  { name: 'Hostel', location: 'Student Hostel A', time: '12 min' }
];

export default function CampusNavigation({ onBack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [routeActive, setRouteActive] = useState(false);
  const [currentLocation] = useState({ x: 175, y: 175 }); // User's current position

  const filteredLocations = campusLocations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setRouteActive(true);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Academic': 'bg-blue-500',
      'Dining': 'bg-orange-500',
      'Housing': 'bg-green-500',
      'Recreation': 'bg-purple-500',
      'Entry': 'bg-gray-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const MapPin = ({ location, isSelected, index }) => (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => handleLocationSelect(location)}
      className={`absolute transform -translate-x-1/2 -translate-y-full cursor-pointer ${
        !accessibilityMode || location.accessible ? '' : 'opacity-40'
      }`}
      style={{ left: location.coordinates.x, top: location.coordinates.y }}
    >
      <motion.div
        animate={isSelected ? { y: [-2, 2, -2] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className={`w-8 h-8 ${getCategoryColor(location.category)} rounded-full flex items-center justify-center shadow-lg ${
          isSelected ? 'ring-4 ring-white ring-offset-2' : ''
        }`}
      >
        <location.icon className="h-4 w-4 text-white" />
      </motion.div>
      <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-current text-current mx-auto" />
      {accessibilityMode && location.accessible && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -bottom-2 -right-2 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
        >
          <Accessibility className="h-2 w-2 text-white" />
        </motion.div>
      )}
    </motion.div>
  );

  const UserLocation = () => (
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"
      style={{ left: currentLocation.x, top: currentLocation.y }}
    >
      <motion.div
        animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute inset-0 bg-blue-600 rounded-full"
      />
    </motion.div>
  );

  const RouteAnimation = () => {
    if (!routeActive || !selectedLocation) return null;

    const startX = currentLocation.x;
    const startY = currentLocation.y;
    const endX = selectedLocation.coordinates.x;
    const endY = selectedLocation.coordinates.y;

    const pathLength = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));

    return (
      <motion.svg
        className="absolute inset-0 pointer-events-none"
        width="100%"
        height="100%"
      >
        <motion.path
          d={`M ${startX} ${startY} L ${endX} ${endY}`}
          stroke="#3b82f6"
          strokeWidth="3"
          strokeDasharray="10,5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </motion.svg>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl font-bold">Campus Navigation</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <Accessibility className="h-4 w-4 text-muted-foreground" />
            <Switch
              checked={accessibilityMode}
              onCheckedChange={setAccessibilityMode}
            />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search campus locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Quick Destinations */}
        <div>
          <h2 className="font-medium mb-3">Quick Destinations</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickDestinations.map((dest, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
                className="cursor-pointer"
              >
                <Card className="p-3 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-2">
                    <Navigation className="h-4 w-4 text-primary" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{dest.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{dest.location}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {dest.time}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Campus Map */}
        <Card className="overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Campus Map</span>
              {accessibilityMode && (
                <Badge className="bg-green-500 text-white">
                  <Accessibility className="h-3 w-3 mr-1" />
                  Accessible Routes
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative bg-green-50 h-80 overflow-hidden">
              {/* Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200" />
              
              {/* Buildings/Areas (simplified representation) */}
              <div className="absolute top-10 left-20 w-16 h-12 bg-gray-300 rounded"></div>
              <div className="absolute top-20 left-40 w-20 h-16 bg-blue-200 rounded"></div>
              <div className="absolute top-40 left-30 w-18 h-14 bg-orange-200 rounded"></div>
              <div className="absolute bottom-20 left-15 w-22 h-18 bg-green-300 rounded"></div>
              <div className="absolute top-30 right-20 w-24 h-20 bg-purple-200 rounded"></div>

              {/* Route Animation */}
              <RouteAnimation />

              {/* User Location */}
              <UserLocation />

              {/* Location Pins */}
              {filteredLocations.map((location, index) => {
                if (accessibilityMode && !location.accessible) return null;
                return (
                  <MapPin
                    key={location.id}
                    location={location}
                    isSelected={selectedLocation?.id === location.id}
                    index={index}
                  />
                );
              })}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
                <h4 className="font-medium text-sm">Legend</h4>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span>Your Location</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Academic</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Dining</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Housing</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selected Location Details */}
        <AnimatePresence>
          {selectedLocation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${getCategoryColor(selectedLocation.category)} rounded-full flex items-center justify-center`}>
                        <selectedLocation.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium">{selectedLocation.name}</h3>
                        <p className="text-sm text-muted-foreground">{selectedLocation.description}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{selectedLocation.category}</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{selectedLocation.estimatedTime}</span>
                      </div>
                      {selectedLocation.accessible && (
                        <div className="flex items-center space-x-1 text-green-600">
                          <Accessibility className="h-4 w-4" />
                          <span>Accessible</span>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Navigation className="h-4 w-4 mr-2" />
                        Directions
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => {
                          setSelectedLocation(null);
                          setRouteActive(false);
                        }}
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}