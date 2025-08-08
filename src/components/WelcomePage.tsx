import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Volume2, Mic, Heart, Users, Smartphone } from 'lucide-react';

const WelcomePage = ({ onStart }: { onStart: () => void }) => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const features = [
    {
      icon: <Mic className="w-12 h-12 text-blue-600" />,
      title: "Voice First Interface",
      description: "Speak naturally in your language to find government schemes"
    },
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: "Personalized Results",
      description: "Get schemes matched to your specific needs and eligibility"
    },
    {
      icon: <Heart className="w-12 h-12 text-blue-600" />,
      title: "Save Favorites",
      description: "Bookmark schemes you're interested in for easy access later"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    setIsExiting(true);
    setTimeout(onStart, 1000);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center"
          style={{ backgroundImage: "url('/images/INDIA.jpg')" }}
        >
          <div className="backdrop-blur-sm bg-white/80 p-8 rounded-3xl shadow-2xl max-w-4xl mx-4">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <div className="flex justify-center mb-6">
                <img 
                  src="/images/logo.png" 
                  alt="Voice2Help Logo" 
                  className="w-24 h-24 object-contain"
                />
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Welcome to Voice2Help
              </h1>
              <p className="text-xl text-gray-700 max-w-2xl mx-auto">
                Your voice-powered gateway to discover government welfare schemes
              </p>
            </motion.div>

            <div className="mb-12">
              <div className="relative h-48">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFeature}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex flex-col items-center"
                  >
                    <div className="mb-4">{features[currentFeature].icon}</div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      {features[currentFeature].title}
                    </h3>
                    <p className="text-gray-600 text-center max-w-md">
                      {features[currentFeature].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              
              <div className="flex justify-center gap-2 mt-6">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeature(index)}
                    className={`w-3 h-3 rounded-full ${currentFeature === index ? 'bg-blue-600' : 'bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
            >
              <button
                onClick={handleStart}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 text-lg font-medium"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 grid grid-cols-3 gap-4"
            >
              <div className="text-center p-4">
                <Volume2 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Supports 10+ Indian languages</p>
              </div>
              <div className="text-center p-4">
                <Smartphone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Works on low-end devices</p>
              </div>
              <div className="text-center p-4">
                <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">No registration needed</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Modify your App component to include the welcome page
export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  if (showWelcome) {
    return <WelcomePage onStart={() => setShowWelcome(false)} />;
  }

  // Your existing App component return here
  return (
    // ... your existing app implementation
  );
}