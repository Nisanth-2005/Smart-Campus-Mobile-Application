import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  TrendingUp, 
  ShoppingCart,
  Plus,
  Minus,
  Star,
  Timer
} from 'lucide-react';

const queueData = {
  current: 12,
  average: 8,
  waitTime: 15, // minutes
  status: 'medium' // low, medium, high
};

const menuItems = [
  {
    id: 1,
    name: 'Chicken Biryani',
    price: 120,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=200&h=150&fit=crop',
    rating: 4.5,
    prepTime: 10,
    available: true
  },
  {
    id: 2,
    name: 'Veg Thali',
    price: 80,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=150&fit=crop',
    rating: 4.2,
    prepTime: 8,
    available: true
  },
  {
    id: 3,
    name: 'Masala Dosa',
    price: 60,
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1630851242873-622de3bb2e16?w=200&h=150&fit=crop',
    rating: 4.7,
    prepTime: 12,
    available: true
  },
  {
    id: 4,
    name: 'Fresh Fruit Juice',
    price: 30,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=200&h=150&fit=crop',
    rating: 4.0,
    prepTime: 3,
    available: true
  }
];

export default function CafeteriaQueue({ onBack }) {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('queue');
  const [currentQueue, setCurrentQueue] = useState(queueData.current);

  // Simulate real-time queue updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQueue(prev => {
        const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        return Math.max(0, Math.min(20, prev + change));
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getQueueStatus = (count) => {
    if (count <= 5) return { status: 'low', color: 'bg-green-500', text: 'Short Queue' };
    if (count <= 12) return { status: 'medium', color: 'bg-yellow-500', text: 'Medium Queue' };
    return { status: 'high', color: 'bg-red-500', text: 'Long Queue' };
  };

  const queueStatus = getQueueStatus(currentQueue);
  const queueProgress = Math.min((currentQueue / 20) * 100, 100);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    if (existingItem && existingItem.quantity > 1) {
      setCart(cart.map(cartItem => 
        cartItem.id === itemId 
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      ));
    } else {
      setCart(cart.filter(cartItem => cartItem.id !== itemId));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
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
            <h1 className="text-xl font-bold">Cafeteria</h1>
          </div>
          
          {cart.length > 0 && (
            <div className="relative">
              <Button className="bg-primary hover:bg-primary/90">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Queue Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden"
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Live Queue Status</span>
                </CardTitle>
                <Badge className={`${queueStatus.color} text-white`}>
                  {queueStatus.text}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Animated Queue Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>People in queue</span>
                  <span className="font-medium">{currentQueue}/20</span>
                </div>
                <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${queueProgress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${queueStatus.color} rounded-full`}
                  />
                  <motion.div
                    animate={{ x: [0, 100] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="absolute inset-0 bg-white/30 w-4 skew-x-12"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-2xl font-bold">{Math.ceil(currentQueue * 1.2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Est. Wait (min)</p>
                </div>
                <div>
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-2xl font-bold">{queueData.average}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Avg Queue</p>
                </div>
                <div>
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <Timer className="h-4 w-4 text-muted-foreground" />
                    <span className="text-2xl font-bold">15</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Prep Time (min)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full">
            <TabsTrigger value="queue" className="flex-1">Queue Status</TabsTrigger>
            <TabsTrigger value="menu" className="flex-1">Menu & Order</TabsTrigger>
          </TabsList>

          <TabsContent value="queue" className="space-y-4">
            {/* Queue Analytics */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Queue Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span>Peak Hours</span>
                    <span className="font-medium">12:30 PM - 1:30 PM</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span>Best Time to Visit</span>
                    <span className="font-medium text-green-600">2:30 PM - 4:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span>Average Wait Today</span>
                    <span className="font-medium">12 minutes</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pre-order Suggestion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 rounded-2xl p-6 text-white"
            >
              <h3 className="text-lg font-bold mb-2">Skip the Queue!</h3>
              <p className="text-white/90 mb-4">
                Pre-order your meal and pick it up when ready. Save time and avoid waiting.
              </p>
              <Button 
                variant="secondary" 
                onClick={() => setActiveTab('menu')}
                className="bg-white text-primary hover:bg-white/90"
              >
                Order Now
              </Button>
            </motion.div>
          </TabsContent>

          <TabsContent value="menu" className="space-y-4">
            {/* Menu Items */}
            <div className="space-y-4">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-24 h-24 object-cover"
                        />
                        <div className="flex-1 p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-medium">{item.name}</h3>
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <Badge variant="outline" className="text-xs">
                                  {item.category}
                                </Badge>
                                <div className="flex items-center space-x-1">
                                  <Star className="h-3 w-3 fill-current text-yellow-400" />
                                  <span>{item.rating}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold">₹{item.price}</p>
                              <p className="text-xs text-muted-foreground">{item.prepTime} min</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <Badge variant={item.available ? "default" : "secondary"}>
                              {item.available ? 'Available' : 'Sold Out'}
                            </Badge>
                            
                            {cart.find(cartItem => cartItem.id === item.id) ? (
                              <div className="flex items-center space-x-2">
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => removeFromCart(item.id)}
                                  className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center"
                                >
                                  <Minus className="h-4 w-4" />
                                </motion.button>
                                <span className="w-8 text-center font-medium">
                                  {cart.find(cartItem => cartItem.id === item.id)?.quantity || 0}
                                </span>
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => addToCart(item)}
                                  className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center"
                                >
                                  <Plus className="h-4 w-4" />
                                </motion.button>
                              </div>
                            ) : (
                              <motion.div whileTap={{ scale: 0.95 }}>
                                <Button 
                                  size="sm" 
                                  onClick={() => addToCart(item)}
                                  disabled={!item.available}
                                >
                                  <Plus className="h-4 w-4 mr-1" />
                                  Add
                                </Button>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sticky bottom-4"
              >
                <Card className="border-0 shadow-xl bg-primary text-white">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium">{getTotalItems()} items in cart</p>
                        <p className="text-white/80 text-sm">Ready in ~{Math.max(...cart.map(item => item.prepTime))} min</p>
                      </div>
                      <p className="text-2xl font-bold">₹{getTotalPrice()}</p>
                    </div>
                    
                    <motion.div whileTap={{ scale: 0.98 }}>
                      <Button 
                        className="w-full bg-white text-primary hover:bg-white/90"
                        size="lg"
                      >
                        Pre-Order Now
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}