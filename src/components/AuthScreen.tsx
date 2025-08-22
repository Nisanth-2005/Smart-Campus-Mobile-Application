import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Mail, Lock, User, School, Eye, EyeOff } from 'lucide-react';

export default function AuthScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    universityId: ''
  });
  const [focusedField, setFocusedField] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login - in real app, this would validate credentials
    const userData = {
      name: formData.name || 'John Doe',
      email: formData.email || 'john@university.edu',
      universityId: formData.universityId || 'CS2024001',
      department: 'Computer Science'
    };
    onLogin(userData);
  };

  const handleGoogleLogin = () => {
    // Mock Google login
    const userData = {
      name: 'John Doe',
      email: 'john@gmail.com',
      universityId: 'CS2024001',
      department: 'Computer Science'
    };
    onLogin(userData);
  };

  const handleUniversityIdLogin = () => {
    // Mock University ID login
    const userData = {
      name: 'John Doe',
      email: 'john@university.edu',
      universityId: formData.universityId,
      department: 'Computer Science'
    };
    onLogin(userData);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4"
            >
              <span className="text-white text-xl font-bold">SC</span>
            </motion.div>
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Sign in to your Smart Campus account</CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs value={isLogin ? "login" : "signup"} onValueChange={(v) => setIsLogin(v === "login")}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <motion.div
                      animate={{
                        scale: focusedField === 'email' ? 1.02 : 1,
                        boxShadow: focusedField === 'email' ? '0 0 0 2px rgba(3, 2, 19, 0.1)' : '0 0 0 0px transparent'
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField('')}
                        className="pl-10"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <motion.div
                      animate={{
                        scale: focusedField === 'password' ? 1.02 : 1,
                        boxShadow: focusedField === 'password' ? '0 0 0 2px rgba(3, 2, 19, 0.1)' : '0 0 0 0px transparent'
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField('')}
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </motion.div>
                  </div>

                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      Sign In
                    </Button>
                  </motion.div>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <motion.div
                      animate={{
                        scale: focusedField === 'name' ? 1.02 : 1,
                        boxShadow: focusedField === 'name' ? '0 0 0 2px rgba(3, 2, 19, 0.1)' : '0 0 0 0px transparent'
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField('')}
                        className="pl-10"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <motion.div
                      animate={{
                        scale: focusedField === 'signup-email' ? 1.02 : 1,
                        boxShadow: focusedField === 'signup-email' ? '0 0 0 2px rgba(3, 2, 19, 0.1)' : '0 0 0 0px transparent'
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="your.email@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onFocus={() => setFocusedField('signup-email')}
                        onBlur={() => setFocusedField('')}
                        className="pl-10"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <motion.div
                      animate={{
                        scale: focusedField === 'signup-password' ? 1.02 : 1,
                        boxShadow: focusedField === 'signup-password' ? '0 0 0 2px rgba(3, 2, 19, 0.1)' : '0 0 0 0px transparent'
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="signup-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        onFocus={() => setFocusedField('signup-password')}
                        onBlur={() => setFocusedField('')}
                        className="pl-10"
                      />
                    </motion.div>
                  </div>

                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      Create Account
                    </Button>
                  </motion.div>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6">
              <Separator className="mb-4" />
              <p className="text-center text-sm text-muted-foreground mb-4">Or continue with</p>
              
              <div className="space-y-3">
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleGoogleLogin}
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </Button>
                </motion.div>

                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleUniversityIdLogin}
                  >
                    <School className="w-4 h-4 mr-2" />
                    University ID Login
                  </Button>
                </motion.div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}