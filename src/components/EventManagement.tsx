import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Search, 
  Calendar, 
  MapPin, 
  Users, 
  Clock,
  Heart,
  Share2,
  Filter,
  Grid3X3,
  List
} from 'lucide-react';

const eventCategories = ['All', 'Cultural', 'Sports', 'Technical', 'Workshops'];

const mockEvents = [
  {
    id: 1,
    title: 'AI & Machine Learning Workshop',
    description: 'Learn the fundamentals of AI and ML with hands-on projects.',
    date: '2024-12-15',
    time: '2:00 PM - 5:00 PM',
    location: 'Computer Lab A',
    category: 'Technical',
    attendees: 45,
    maxAttendees: 50,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=200&fit=crop',
    organizer: 'CS Department',
    isRegistered: false,
    isFavorite: false
  },
  {
    id: 2,
    title: 'Annual Cultural Fest',
    description: 'Celebrate diversity with music, dance, and cultural performances.',
    date: '2024-12-18',
    time: '6:00 PM - 10:00 PM',
    location: 'Main Auditorium',
    category: 'Cultural',
    attendees: 200,
    maxAttendees: 300,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=200&fit=crop',
    organizer: 'Student Council',
    isRegistered: true,
    isFavorite: true
  },
  {
    id: 3,
    title: 'Basketball Tournament',
    description: 'Inter-department basketball championship.',
    date: '2024-12-20',
    time: '4:00 PM - 8:00 PM',
    location: 'Basketball Court',
    category: 'Sports',
    attendees: 80,
    maxAttendees: 100,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=200&fit=crop',
    organizer: 'Sports Committee',
    isRegistered: false,
    isFavorite: false
  },
  {
    id: 4,
    title: 'Entrepreneurship Workshop',
    description: 'Learn how to start your own business from successful entrepreneurs.',
    date: '2024-12-22',
    time: '10:00 AM - 4:00 PM',
    location: 'Business Lab',
    category: 'Workshops',
    attendees: 30,
    maxAttendees: 40,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=200&fit=crop',
    organizer: 'Entrepreneurship Cell',
    isRegistered: false,
    isFavorite: true
  }
];

export default function EventManagement({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [events, setEvents] = useState(mockEvents);

  const filteredEvents = events.filter(event => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleRegister = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, isRegistered: !event.isRegistered, attendees: event.isRegistered ? event.attendees - 1 : event.attendees + 1 }
        : event
    ));
  };

  const handleFavorite = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, isFavorite: !event.isFavorite }
        : event
    ));
  };

  const EventCard = ({ event, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="cursor-pointer"
      onClick={() => handleEventClick(event)}
    >
      <Card className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300">
        <div className="relative h-48">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-white/90 text-foreground">
              {event.category}
            </Badge>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              handleFavorite(event.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full ${
              event.isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-foreground'
            } hover:bg-red-500 hover:text-white transition-colors`}
          >
            <Heart className="h-4 w-4" fill={event.isFavorite ? 'currentColor' : 'none'} />
          </motion.button>
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-bold text-lg mb-2 line-clamp-2">{event.title}</h3>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{event.description}</p>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(event.date).toLocaleDateString()} • {event.time}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>{event.attendees}/{event.maxAttendees} attending</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <Badge variant={event.isRegistered ? "default" : "outline"}>
              {event.isRegistered ? 'Registered' : 'Available'}
            </Badge>
            <Button 
              size="sm" 
              variant={event.isRegistered ? "outline" : "default"}
              onClick={(e) => {
                e.stopPropagation();
                handleRegister(event.id);
              }}
            >
              {event.isRegistered ? 'Unregister' : 'Register'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (selectedEvent) {
    return (
      <div className="min-h-screen bg-background">
        {/* Event Detail Header */}
        <div className="relative h-64">
          <img 
            src={selectedEvent.image} 
            alt={selectedEvent.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute top-4 left-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedEvent(null)}
              className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <Badge className="mb-2 bg-white/20 backdrop-blur-sm text-white">
              {selectedEvent.category}
            </Badge>
            <h1 className="text-2xl font-bold text-white mb-2">{selectedEvent.title}</h1>
            <p className="text-white/90">{selectedEvent.organizer}</p>
          </div>
        </div>

        {/* Event Details */}
        <div className="p-4 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex space-x-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleFavorite(selectedEvent.id)}
                className={`p-3 rounded-full ${
                  selectedEvent.isFavorite ? 'bg-red-500 text-white' : 'bg-muted text-foreground'
                }`}
              >
                <Heart className="h-5 w-5" fill={selectedEvent.isFavorite ? 'currentColor' : 'none'} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-full bg-muted text-foreground"
              >
                <Share2 className="h-5 w-5" />
              </motion.button>
            </div>
            
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg"
                variant={selectedEvent.isRegistered ? "outline" : "default"}
                onClick={() => handleRegister(selectedEvent.id)}
                className="px-8"
              >
                {selectedEvent.isRegistered ? 'Unregister' : 'Register Now'}
              </Button>
            </motion.div>
          </div>

          {/* Event Info */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold mb-2">About</h2>
              <p className="text-muted-foreground leading-relaxed">{selectedEvent.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Date & Time</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(selectedEvent.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-muted-foreground">{selectedEvent.time}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">{selectedEvent.location}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Attendees</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedEvent.attendees}/{selectedEvent.maxAttendees}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Duration</p>
                    <p className="text-sm text-muted-foreground">3 hours</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            <h1 className="text-xl font-bold">Events</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="w-full justify-start overflow-x-auto">
              {eventCategories.map(category => (
                <TabsTrigger key={category} value={category} className="whitespace-nowrap">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Events Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${searchQuery}-${viewMode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No events found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-4'}>
                {filteredEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}