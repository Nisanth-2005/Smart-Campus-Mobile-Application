import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const onboardingData = [
  {
    title: "Discover & Join Events",
    description: "Stay updated with campus events, workshops, and activities. Never miss out on what's happening around you.",
    icon: "🎉",
    animation: "slide-in"
  },
  {
    title: "Never Lose Anything Again",
    description: "Report lost items and find what others have lost. Our smart matching system helps reunite you with your belongings.",
    icon: "🧳",
    animation: "zoom-in"
  },
  {
    title: "Beat the Queue",
    description: "Check cafeteria queue status in real-time and pre-order your meals to save time.",
    icon: "🍔",
    animation: "slide-left"
  },
  {
    title: "Navigate with Ease",
    description: "Find your way around campus with our interactive map and turn-by-turn directions.",
    icon: "🗺️",
    animation: "pop-up"
  }
];

export default function OnboardingFlow({ onComplete }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < onboardingData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const getAnimationVariants = (animation) => {
    switch (animation) {
      case 'slide-in':
        return {
          initial: { x: 100, opacity: 0 },
          animate: { x: 0, opacity: 1 },
          exit: { x: -100, opacity: 0 }
        };
      case 'zoom-in':
        return {
          initial: { scale: 0.5, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 1.5, opacity: 0 }
        };
      case 'slide-left':
        return {
          initial: { x: -100, opacity: 0 },
          animate: { x: 0, opacity: 1 },
          exit: { x: 100, opacity: 0 }
        };
      case 'pop-up':
        return {
          initial: { y: 50, scale: 0.8, opacity: 0 },
          animate: { y: 0, scale: 1, opacity: 1 },
          exit: { y: -50, scale: 0.8, opacity: 0 }
        };
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 }
        };
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Skip Button */}
      <div className="flex justify-end p-6">
        <Button variant="ghost" onClick={onComplete} className="text-muted-foreground">
          Skip
        </Button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            {...getAnimationVariants(onboardingData[currentSlide].animation)}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center max-w-sm"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-8xl mb-8"
            >
              {onboardingData[currentSlide].icon}
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-2xl font-bold mb-4 text-foreground"
            >
              {onboardingData[currentSlide].title}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-muted-foreground leading-relaxed"
            >
              {onboardingData[currentSlide].description}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="px-8 pb-12">
        {/* Progress Indicators */}
        <div className="flex justify-center space-x-2 mb-8">
          {onboardingData.map((_, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{
                width: index === currentSlide ? 24 : 8,
                backgroundColor: index === currentSlide ? '#030213' : '#e5e5e5'
              }}
              transition={{ duration: 0.3 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            size="lg"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center space-x-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </Button>

          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              onClick={nextSlide}
              className="flex items-center space-x-2 bg-primary hover:bg-primary/90"
            >
              <span>{currentSlide === onboardingData.length - 1 ? 'Get Started' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}