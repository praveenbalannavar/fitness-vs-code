import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    role: 'Sports Medicine Physician',
    avatar: 'SM',
    rating: 5,
    text: 'FitAI has revolutionized how I monitor my patients\' recovery. The AI-driven insights have helped me identify patterns I would have missed otherwise. It\'s like having a specialist consultant available 24/7.',
    color: 'bg-purple-500',
  },
  {
    id: 2,
    name: 'James Rodriguez',
    role: 'Professional Athlete',
    avatar: 'JR',
    rating: 5,
    text: 'The personalized workout recommendations are incredible. FitAI adapted my training plan based on my recovery metrics, and I saw a 15% improvement in my performance within just 8 weeks.',
    color: 'bg-cyan-500',
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'Fitness Coach',
    avatar: 'EC',
    rating: 5,
    text: 'Managing 30+ clients used to be overwhelming. Now with FitAI\'s trainer dashboard, I can track everyone\'s progress in real-time and provide personalized guidance at scale.',
    color: 'bg-pink-500',
  },
  {
    id: 4,
    name: 'Michael Torres',
    role: 'Gym Owner',
    avatar: 'MT',
    rating: 5,
    text: 'The admin analytics panel gives me insights I never had before. Understanding member engagement patterns has helped increase retention by 40% in our facility.',
    color: 'bg-emerald-500',
  },
  {
    id: 5,
    name: 'Lisa Park',
    role: 'Marathon Runner',
    avatar: 'LP',
    rating: 5,
    text: 'The diet recommendations are spot-on. As someone with specific nutritional needs for endurance training, FitAI created meal plans that actually work and taste great too!',
    color: 'bg-orange-500',
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-blue opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-poppins text-4xl sm:text-5xl font-bold text-white mb-6">
            Trusted by <span className="text-gradient">Experts</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            See what healthcare professionals, athletes, and fitness enthusiasts say about FitAI.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[320px] sm:h-[280px]">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <div className="glass-strong rounded-3xl p-8 sm:p-10 border border-white/10 h-full flex flex-col justify-between">
                  <div>
                    <Quote className="w-10 h-10 text-primary/30 mb-4" />
                    <p className="text-white text-lg sm:text-xl leading-relaxed mb-6">
                      {testimonials[activeIndex].text}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full ${testimonials[activeIndex].color} flex items-center justify-center text-white font-bold text-lg`}>
                        {testimonials[activeIndex].avatar}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{testimonials[activeIndex].name}</div>
                        <div className="text-dark-400 text-sm">{testimonials[activeIndex].role}</div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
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
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > activeIndex ? 1 : -1);
                    setActiveIndex(i);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'bg-primary w-8' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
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

export default Testimonials;

