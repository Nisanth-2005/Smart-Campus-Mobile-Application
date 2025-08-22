import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Bell, 
  Calendar, 
  Package, 
  UtensilsCrossed, 
  MapPin, 
  ChevronRight,
  Star,
  Users,
  Clock
} from 'lucide-react';

const quickActions = [
  { id: 'events', title: 'Events', icon: Calendar, color: 'bg-blue-500', description: 'Discover campus events' },
  { id: 'lost-found', title: 'Lost & Found', icon: Package, color: 'bg-green-500', description: 'Find lost items' },
  { id: 'cafeteria', title: 'Cafeteria', icon: UtensilsCrossed, color: 'bg-orange-500', description: 'Check queue status' },
  { id: 'navigation', title: 'Navigation', icon: MapPin, color: 'bg-purple-500', description: 'Campus directions' }
];

const campusHighlights = [
  {
    id: 1,
    type: 'event',
    title: 'Tech Fest 2024',
    description: 'Annual technology festival with workshops and competitions.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop',
    date: 'Dec 15-17',
    attendees: 500,
    category: 'Technical'
  },
  {
    id: 2,
    type: 'announcement',
    title: 'Library Extended Hours',
    description: 'Library will be open 24/7 during exam week.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop',
    date: 'Dec 10-20',
    category: 'Academic'
  },
  {
    id: 3,
    type: 'offer',
    title: 'Cafeteria Special',
    description: '20% off on all combo meals this week!',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=200&fit=crop',
    date: 'This Week',
    discount: '20% OFF',
    category: 'Food'
  }
];

export default function Dashboard({ user, onNavigate }) {
  const [currentHighlight, setCurrentHighlight] = useState(0);
  const [notificationCount] = useState(3);

  const handleQuickAction = (actionId) => {
    onNavigate(actionId);
  };

  const nextHighlight = () => {
    setCurrentHighlight((prev) => (prev + 1) % campusHighlights.length);
  };

  const prevHighlight = () => {
    setCurrentHighlight((prev) => (prev - 1 + campusHighlights.length) % campusHighlights.length);
  };

  React.useEffect(() => {
    const interval = setInterval(nextHighlight, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="bg-white shadow-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} />
              <AvatarFallback>{user?.name?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium">{user?.name}</h3>
              <p className="text-sm text-muted-foreground">{user?.department}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('profile')}
              className="relative p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center"
                >
                  <span className="text-xs text-white font-medium">{notificationCount}</span>
                </motion.div>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Greeting Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 rounded-2xl p-6 text-white"
        >
          <h1 className="text-2xl font-bold mb-2">Hello, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-white/90">Here's what's happening today!</p>
          <div className="mt-4 flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>3 events today</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>Cafeteria: Low queue</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Action Cards */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleQuickAction(action.id)}
                className="cursor-pointer"
              >
                <Card className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <motion.div
                        initial={{ rotate: -10, scale: 0.8 }}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                        className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center`}
                      >
                        <action.icon className="h-6 w-6 text-white" />
                      </motion.div>
                      
                      <div>
                        <h3 className="font-medium text-foreground">{action.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Campus Highlights Carousel */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Campus Highlights</h2>
            <div className="flex space-x-1">
              {campusHighlights.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentHighlight(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentHighlight ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>

          <motion.div
            key={currentHighlight}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="overflow-hidden border-0 shadow-lg">
              <div className="relative h-48">
                <img 
                  src={campusHighlights[currentHighlight].image} 
                  alt={campusHighlights[currentHighlight].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-foreground">
                    {campusHighlights[currentHighlight].category}
                  </Badge>
                </div>
                {campusHighlights[currentHighlight].discount && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-red-500 text-white">
                      {campusHighlights[currentHighlight].discount}
                    </Badge>
                  </div>
                )}
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2">{campusHighlights[currentHighlight].title}</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {campusHighlights[currentHighlight].description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{campusHighlights[currentHighlight].date}</span>
                    </div>
                    {campusHighlights[currentHighlight].attendees && (
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{campusHighlights[currentHighlight].attendees} attending</span>
                      </div>
                    )}
                  </div>
                  
                  <Button size="sm" variant="ghost" className="text-primary">
                    View Details
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { type: 'event', text: 'You registered for "AI Workshop"', time: '2 hours ago', icon: Calendar },
              { type: 'found', text: 'Your lost item was found!', time: '1 day ago', icon: Package },
              { type: 'order', text: 'Cafeteria order completed', time: '2 days ago', icon: UtensilsCrossed }
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <activity.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">{activity.text}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}