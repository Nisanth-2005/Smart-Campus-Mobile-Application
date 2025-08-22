import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Camera, 
  Bell, 
  Moon, 
  Globe, 
  Shield, 
  HelpCircle,
  LogOut,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Settings,
  Smartphone
} from 'lucide-react';

export default function ProfileSettings({ user, onBack }) {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    events: true,
    lostFound: true,
    cafeteria: false,
    general: true
  });
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@university.edu',
    phone: '+1 (555) 123-4567',
    department: user?.department || 'Computer Science',
    year: 'Third Year',
    rollNumber: user?.universityId || 'CS2024001'
  });

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const stats = [
    { label: 'Events Attended', value: '12', icon: Calendar },
    { label: 'Items Found', value: '3', icon: MapPin },
    { label: 'Orders Placed', value: '28', icon: Smartphone }
  ];

  const settingsSection = [
    {
      title: 'Notifications',
      items: [
        { key: 'events', label: 'Event Reminders', description: 'Get notified about upcoming events', icon: Bell },
        { key: 'lostFound', label: 'Lost & Found', description: 'Alerts for matching lost items', icon: MapPin },
        { key: 'cafeteria', label: 'Cafeteria Updates', description: 'Queue status and meal offers', icon: Globe },
        { key: 'general', label: 'General Updates', description: 'Campus announcements and news', icon: Bell }
      ]
    }
  ];

  const menuItems = [
    { icon: Moon, label: 'Dark Mode', hasSwitch: true, value: darkMode, onChange: setDarkMode },
    { icon: Globe, label: 'Language', value: 'English', isButton: true },
    { icon: Shield, label: 'Privacy & Security', isButton: true },
    { icon: HelpCircle, label: 'Help & Support', isButton: true },
    { icon: LogOut, label: 'Sign Out', isButton: true, destructive: true }
  ];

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
            <h1 className="text-xl font-bold">Profile & Settings</h1>
          </div>
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} />
                    <AvatarFallback className="text-xl">
                      {user?.name?.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white shadow-lg"
                  >
                    <Camera className="h-4 w-4" />
                  </motion.button>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">{profileData.name}</h2>
                  <p className="text-muted-foreground">{profileData.department}</p>
                  <Badge variant="outline" className="mt-2">
                    {profileData.year}
                  </Badge>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 w-full mt-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="roll">Roll Number</Label>
                  <Input
                    id="roll"
                    value={profileData.rollNumber}
                    onChange={(e) => setProfileData({...profileData, rollNumber: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={profileData.department}
                    onChange={(e) => setProfileData({...profileData, department: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="year">Academic Year</Label>
                  <Input
                    id="year"
                    value={profileData.year}
                    onChange={(e) => setProfileData({...profileData, year: e.target.value})}
                  />
                </div>
              </div>

              <Button className="w-full">
                Update Profile
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notification Settings */}
        {settingsSection.map((section, sectionIndex) => (
          <motion.div
            key={sectionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + sectionIndex * 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications[item.key]}
                        onCheckedChange={(value) => handleNotificationChange(item.key, value)}
                      />
                    </div>
                    {itemIndex < section.items.length - 1 && (
                      <Separator className="mt-4" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* App Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>App Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {menuItems.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className={`font-medium ${item.destructive ? 'text-destructive' : ''}`}>
                        {item.label}
                      </span>
                    </div>
                    
                    {item.hasSwitch ? (
                      <Switch
                        checked={item.value}
                        onCheckedChange={item.onChange}
                      />
                    ) : item.isButton ? (
                      <Button variant="ghost" size="sm" className={item.destructive ? 'text-destructive hover:text-destructive' : ''}>
                        {item.value || 'Configure'}
                      </Button>
                    ) : null}
                  </div>
                  {index < menuItems.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center py-4"
        >
          <p className="text-sm text-muted-foreground">Smart Campus v1.0.0</p>
          <p className="text-xs text-muted-foreground mt-1">
            Made with ❤️ for University Students
          </p>
        </motion.div>
      </div>
    </div>
  );
}