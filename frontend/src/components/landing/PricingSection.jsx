import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    icon: Sparkles,
    price: 'Free',
    period: 'forever',
    description: 'Perfect for individuals starting their fitness journey.',
    features: [
      'Basic AI diet recommendations',
      'BMI & BMR calculator',
      'Daily meal logging',
      'Exercise tracking',
      'Weekly progress reports',
    ],
    color: 'from-dark-700 to-dark-800',
    borderColor: 'border-white/10',
    buttonClass: 'btn-secondary',
    popular: false,
  },
  {
    name: 'Pro',
    icon: Zap,
    price: '₹999',
    period: '/month',
    description: 'Advanced features for serious fitness enthusiasts.',
    features: [
      'Everything in Starter',
      'Advanced AI workout plans',
      'Real-time heart rate monitoring',
      'Personal trainer dashboard',
      'Nutrition analytics',
      'Priority support',
    ],
    color: 'from-purple-900/50 to-dark-800',
    borderColor: 'border-primary/50',
    buttonClass: 'btn-primary',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: 'Custom',
    period: '',
    description: 'Complete solution for gyms and healthcare providers.',
    features: [
      'Everything in Pro',
      'Admin analytics panel',
      'Multi-user management',
      'White-label options',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
    ],
    color: 'from-dark-700 to-dark-800',
    borderColor: 'border-white/10',
    buttonClass: 'btn-secondary',
    popular: false,
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const navigate = useNavigate();

  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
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
          <span className="inline-block text-secondary text-sm font-semibold tracking-wider uppercase mb-4">
            Pricing
          </span>
          <h2 className="font-poppins text-4xl sm:text-5xl font-bold text-white mb-6">
            Choose Your <span className="text-gradient">Plan</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Flexible pricing designed to scale with your health and fitness goals.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 border ${plan.borderColor} bg-gradient-to-b ${plan.color} hover-lift ${
                plan.popular ? 'neon-glow scale-105 md:scale-110' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                  plan.popular ? 'from-primary to-secondary' : 'from-dark-600 to-dark-700'
                } flex items-center justify-center mx-auto mb-4`}>
                  <plan.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-dark-400">{plan.period}</span>
                </div>
                <p className="text-dark-400 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full ${
                      plan.popular ? 'bg-primary/20' : 'bg-white/5'
                    } flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-primary' : 'text-dark-400'}`} />
                    </div>
                    <span className="text-dark-200 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate('/register')}
                className={`w-full ${plan.buttonClass} py-3`}
              >
                {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

