
import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '../../src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../src/components/ui/card';
import { Star, Zap, Gem, Check, ArrowRight, Phone, Monitor, Users, TrendingUp } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export default function Offers() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeScreen, setActiveScreen] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    threshold: 0.3,
    triggerOnce: true,
    rootMargin: '-50px 0px'
  });

  const plans = [
    {
      icon: Zap,
      title: 'Scale',
      description: 'Elevate your existing podcast through smarter distribution.',
      features: [
        'Exploration Calls',
        'Pre-Production',
        'Grey Hat Distribution',
        'Inorganic Promotions & Campaign Management',
        '24 x 7 Slack Support',
        'Content Audit',
        'Post-Production',
        'Social Media Management',
        'Reporting & Analytics'
      ],
      highlighted: false,
      backContent: {
        title: 'Scale Your Success',
        description: 'Take your existing podcast to the next level with our proven distribution strategies.',
        stats: [
          { label: 'Avg. Growth', value: '300%' },
          { label: 'Time to Results', value: '30 Days' }
        ]
      }
    },
    {
      icon: Gem,
      title: 'Launch',
      description: 'From concept to dealflow-a podcast built for outcomes.',
      features: [
        'Exploration Calls',
        'Post-Production',
        'Social Media Management',
        'Reporting & Analytics',
        'Visual Identity & Brand Design',
        'Guest Liaison',
        'Pre-Production',
        'Grey Hat Distribution',
        'Inorganic Promotions & Campaign Management',
        '24 x 7 Slack Support',
        'Studio Bookings / Production in Office'
      ],
      highlighted: true,
      backContent: {
        title: 'Launch Your Vision',
        description: 'From concept to dealflow - we build podcasts that drive real business outcomes.',
        stats: [
          { label: 'Success Rate', value: '95%' },
          { label: 'Avg. ROI', value: '500%' }
        ]
      }
    }
  ];

  const mobileScreens = [
    { icon: Phone, label: 'Mobile App', color: 'bg-blue-500' },
    { icon: Monitor, label: 'Dashboard', color: 'bg-green-500' },
    { icon: Users, label: 'Community', color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Analytics', color: 'bg-orange-500' }
  ];

  return (
    <section id="services" className="py-20 sm:py-32 bg-slate-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          Here's What <span className="nalu-heading-gradient">We Offer</span>
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-slate-600">
            Our have a variety of offers that we provide, which can be an option according to your needs
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                              transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
            >
              <motion.div
                className="relative w-full h-full transition-all duration-500"
              >
                {/* Front of Card */}
                <Card className={`${plan.highlighted ? 'bg-slate-900 text-white border-2 border-indigo-500 shadow-2xl shadow-indigo-500/20 animate-pulse-subtle' : 'bg-white text-slate-800 border border-slate-200 shadow-xl hover:shadow-2xl'} flex flex-col h-full rounded-2xl p-8 transition-shadow duration-300`}>
                  <CardHeader className="p-0">
                    <motion.div 
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${plan.highlighted ? 'bg-indigo-500' : 'bg-indigo-100'}`}
                      whileHover={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0]
                      }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <plan.icon className={`w-6 h-6 ${plan.highlighted ? 'text-white' : 'text-indigo-600'}`} />
                    </motion.div>
                    <CardTitle className="text-2xl font-bold">{plan.title}</CardTitle>
                    <CardDescription className={`${plan.highlighted ? 'text-gray-300' : 'text-slate-600'} mt-2 min-h-[3rem]`}>
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="p-0 flex-grow">
                    <ul className="space-y-4 my-8">
                      {plan.features.map((feature, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{
                            duration: 0.3,
                            delay: (index * 0.1) + (i * 0.05) + 0.2,
                            ease: "easeOut"
                          }}
                        >
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                            transition={{
                              duration: 0.4,
                              delay: (index * 0.1) + (i * 0.05) + 0.3,
                              ease: "backOut"
                            }}
                          >
                            <Check className="w-5 h-5 text-indigo-400 mt-1 flex-shrink-0" />
                          </motion.div>
                          <span className={plan.highlighted ? 'text-gray-300' : 'text-slate-700'}>
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                  
                  <CardFooter className="p-0 mt-auto">
                    <Button 
                      variant={plan.highlighted ? 'default' : 'outline'} 
                      className={`w-full rounded-full py-6 text-lg ${plan.highlighted ? 'nalu-button-gradient' : 'border-slate-300 text-indigo-600 bg-white hover:bg-indigo-50 hover:text-indigo-700'}`}
                    >
                      Get Started
                    </Button>
                  </CardFooter>
                </Card>


              </motion.div>
            </motion.div>
          ))}
        </div>


      </div>

      <style>{`
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
        @keyframes pulse-subtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}</style>
    </section>
  );
}
