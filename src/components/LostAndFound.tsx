import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  MapPin, 
  Calendar, 
  Camera,
  Sparkles,
  Package,
  Phone,
  Mail
} from 'lucide-react';

const mockLostItems = [
  {
    id: 1,
    title: 'Black iPhone 14',
    description: 'Lost near the library, black case with a small crack on the back.',
    location: 'Central Library',
    date: '2024-12-10',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
    category: 'Electronics',
    contact: 'john@university.edu',
    status: 'lost',
    aiMatch: 85
  },
  {
    id: 2,
    title: 'Red Backpack',
    description: 'Red Jansport backpack with CS textbooks inside.',
    location: 'Computer Science Building',
    date: '2024-12-12',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop',
    category: 'Bags',
    contact: 'sarah@university.edu',
    status: 'lost',
    aiMatch: 0
  },
  {
    id: 3,
    title: 'Silver Watch',
    description: 'Found this silver watch in the cafeteria.',
    location: 'Main Cafeteria',
    date: '2024-12-13',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=200&fit=crop',
    category: 'Accessories',
    contact: 'admin@university.edu',
    status: 'found',
    aiMatch: 92
  }
];

export default function LostAndFound({ onBack }) {
  const [activeTab, setActiveTab] = useState('lost');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState(mockLostItems);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportForm, setReportForm] = useState({
    title: '',
    description: '',
    location: '',
    category: 'Electronics',
    contact: '',
    type: 'lost'
  });

  const filteredItems = items.filter(item => {
    const matchesTab = activeTab === 'all' || item.status === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: items.length + 1,
      ...reportForm,
      date: new Date().toISOString().split('T')[0],
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop',
      status: reportForm.type,
      aiMatch: 0
    };
    setItems([newItem, ...items]);
    setShowReportDialog(false);
    setReportForm({
      title: '',
      description: '',
      location: '',
      category: 'Electronics',
      contact: '',
      type: 'lost'
    });
  };

  const ItemCard = ({ item, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -2 }}
    >
      <Card className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300">
        {/* AI Match Banner */}
        {item.aiMatch > 80 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 text-center relative overflow-hidden"
          >
            <motion.div
              animate={{ x: [0, 100] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-0 bg-white/20 w-4 skew-x-12"
            />
            <div className="flex items-center justify-center space-x-2 relative z-10">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">AI Match Found! {item.aiMatch}%</span>
              <Sparkles className="h-4 w-4" />
            </div>
          </motion.div>
        )}

        <div className="relative h-48">
          <img 
            src={item.image} 
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <Badge 
              variant={item.status === 'lost' ? 'destructive' : 'default'}
              className={item.status === 'lost' ? 'bg-red-500' : 'bg-green-500'}
            >
              {item.status === 'lost' ? 'Lost' : 'Found'}
            </Badge>
          </div>
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-white/90 text-foreground">
              {item.category}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-bold text-lg mb-2">{item.title}</h3>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{item.description}</p>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{item.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(item.date).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <Button variant="outline" size="sm">
              <Mail className="h-4 w-4 mr-2" />
              Contact
            </Button>
            {item.aiMatch > 80 && (
              <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
                <Sparkles className="h-4 w-4 mr-2" />
                Claim Match
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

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
            <h1 className="text-xl font-bold">Lost & Found</h1>
          </div>
          
          <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
            <DialogTrigger asChild>
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Report Item
                </Button>
              </motion.div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Report Lost/Found Item</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <Tabs value={reportForm.type} onValueChange={(v) => setReportForm({...reportForm, type: v})}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="lost">Lost Item</TabsTrigger>
                    <TabsTrigger value="found">Found Item</TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Item Title</label>
                  <Input
                    placeholder="e.g., Black iPhone, Red Backpack"
                    value={reportForm.title}
                    onChange={(e) => setReportForm({...reportForm, title: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Describe the item in detail..."
                    value={reportForm.description}
                    onChange={(e) => setReportForm({...reportForm, description: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Input
                    placeholder="Where was it lost/found?"
                    value={reportForm.location}
                    onChange={(e) => setReportForm({...reportForm, location: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Contact Email</label>
                  <Input
                    type="email"
                    placeholder="your.email@university.edu"
                    value={reportForm.contact}
                    onChange={(e) => setReportForm({...reportForm, contact: e.target.value})}
                    required
                  />
                </div>

                <motion.div
                  whileTap={{ scale: 0.98 }}
                  className="border-2 border-dashed border-muted rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
                >
                  <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Click to upload image</p>
                </motion.div>

                <div className="flex space-x-3">
                  <Button type="button" variant="outline" onClick={() => setShowReportDialog(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    Report Item
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search lost and found items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full">
            <TabsTrigger value="lost" className="flex-1">Lost Items</TabsTrigger>
            <TabsTrigger value="found" className="flex-1">Found Items</TabsTrigger>
            <TabsTrigger value="all" className="flex-1">All Items</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${searchQuery}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No items found</h3>
                <p className="text-muted-foreground">Try adjusting your search</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.map((item, index) => (
                  <ItemCard key={item.id} item={item} index={index} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}