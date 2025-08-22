import React from 'react';
import { motion } from 'motion/react';

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/90 to-primary/80 flex flex-col items-center justify-center px-6">
      {/* University Logo Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 1.2,
          ease: "easeOut"
        }}
        className="mb-8"
      >
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
          <motion.div
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ 
              delay: 0.5,
              duration: 0.8,
              ease: "easeOut"
            }}
            className="w-16 h-16 bg-primary rounded-full flex items-center justify-center"
          >
            <span className="text-white text-2xl font-bold">SC</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Tagline Animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 1,
          duration: 0.8,
          ease: "easeOut"
        }}
        className="text-center"
      >
        <h1 className="text-white text-3xl font-bold mb-2">Smart Campus</h1>
        <p className="text-white/80 text-lg">Your Digital Campus Companion</p>
      </motion.div>

      {/* Loading Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-20"
      >
        <div className="flex space-x-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ y: 0 }}
              animate={{ y: [-5, 5, -5] }}
              transition={{
                repeat: Infinity,
                duration: 1,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
              className="w-2 h-2 bg-white/60 rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}