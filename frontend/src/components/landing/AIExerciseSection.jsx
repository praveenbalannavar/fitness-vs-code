import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Dumbbell, Timer, Flame, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const exercises = [
  {
    id: 1,
    name: 'HIIT Cardio Blast',
    category: 'Cardio',
    duration: '25 min',
    calories: 320,
    level: 'Advanced',
    rating: 4.9,
    color: 'from-orange-500 to-red-500',
    description: 'High-intensity interval training designed to maximize calorie burn and improve cardiovascular endurance.',
    tags: ['Fat Burn', 'Endurance'],
  },
  {
    id: 2,
    name: 'AI Strength Core',
    category: 'Strength',
    duration: '40 min',
    calories: 280,
    level: 'Intermediate',
    rating: 4.8,
    color: 'from-blue-500 to-cyan-500',
    description: 'AI-optimized strength routine targeting all major muscle groups for balanced development.',
    tags: ['Muscle Gain', 'Core'],
  },
  {
    id: 3,
    name: 'Yoga Flow AI',
    category: 'Flexibility',
    duration: '30 min',
    calories: 150,
    level: 'Beginner',
    rating: 4.7,
    color: 'from-purple-500 to-pink-500',
    description: 'Personalized yoga sequences that adapt to your flexibility level and recovery needs.',
    tags: ['Recovery', 'Flexibility'],
  },
  {
    id: 4,
    name: 'Power Lifting Pro',
    category: 'Strength',
    duration: '55 min',
    calories: 400,
    level: 'Advanced',
    rating: 5.0,
    color: 'from-emerald-500 to-teal-500',
    description: 'Progressive overload program with AI-guided form correction and weight recommendations.',
    tags: ['Strength', 'Power'],
  },
];

const AIExerciseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % exercises.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + exercises.length) % exercises.length);

  return (
    <section id="exercises" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-purple opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
            AI Exercises
          </span>
          <h2 className="font-poppins text-4xl sm:text-5xl font-bold text-white mb-6">
            Smart <span className="text-gradient">Workout</span> Recommendations
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Our AI analyzes your fitness level, goals, and recovery status to recommend the perfect workout every time.
          </p>
        </motion.div>

        {/* Exercise Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Exercise Card */}
                <div className="glass-strong rounded-3xl p-8 border border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${exercises[activeIndex].color} text-white`}>
                      {exercises[activeIndex].category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white text-sm font-medium">{exercises[activeIndex].rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-4">{exercises[activeIndex].name}</h3>
                  <p className="text-dark-300 mb-6">{exercises[activeIndex].description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="glass rounded-xl p-3 text-center">
                      <Timer className="w-5 h-5 text-secondary mx-auto mb-1" />
                      <div className="text-white font-semibold">{exercises[activeIndex].duration}</div>
                      <div className="text-dark-400 text-xs">Duration</div>
                    </div>
                    <div className="glass rounded-xl p-3 text-center">
                      <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                      <div className="text-white font-semibold">{exercises[activeIndex].calories}</div>
                      <div className="text-dark-400 text-xs">Calories</div>
                    </div>
                    <div className="glass rounded-xl p-3 text-center">
                      <Dumbbell className="w-5 h-5 text-primary mx-auto mb-1" />
                      <div className="text-white font-semibold">{exercises[activeIndex].level}</div>
                      <div className="text-dark-400 text-xs">Level</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {exercises[activeIndex].tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full glass text-dark-200 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual Representation */}
                <div className="relative">
                  <motion.div
                    className={`w-full aspect-square rounded-3xl bg-gradient-to-br ${exercises[activeIndex].color} opacity-20 blur-3xl absolute inset-0`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <div className="relative glass-card rounded-3xl p-8 h-full flex flex-col items-center justify-center min-h-[400px]">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="w-32 h-32 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center mb-6"
                    >
                      <Dumbbell className="w-12 h-12 text-white" />
                    </motion.div>
                    <h4 className="text-2xl font-bold text-white mb-2">AI-Powered</h4>
                    <p className="text-dark-300 text-center">Personalized intensity adjustments in real-time</p>
                    
                    {/* Animated Bars */}
                    <div className="flex items-end gap-2 mt-8 h-16">
                      {[40, 70, 50, 90, 60, 80, 45].map((height, i) => (
                        <motion.div
                          key={i}
                          className="w-3 bg-gradient-to-t from-primary to-secondary rounded-full"
                          animate={{ height: [`${height}%`, `${height + 20}%`, `${height}%`] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex gap-2">
              {exercises.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'bg-primary w-8' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIExerciseSection;

