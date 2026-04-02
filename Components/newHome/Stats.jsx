import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Download, Play } from 'lucide-react';

export default function Stats() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    threshold: 0.7,
    triggerOnce: true
  });

  const stats = [
    { 
      number: 30, 
      label: 'Million Views', 
      color: 'text-purple-400',
      icon: TrendingUp,
      suffix: '+'
    },
    { 
      number: 200, 
      label: 'Followers', 
      color: 'text-blue-400',
      icon: Users,
      suffix: 'K'
    },
    { 
      number: 3, 
      label: 'Million Downloads', 
      color: 'text-purple-400',
      icon: Download,
      suffix: '+'
    },
    { 
      number: 500, 
      label: 'Episodes Produced', 
      color: 'text-green-400',
      icon: Play,
      suffix: '+'
    }
  ];

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  return (
    <section className="py-10 sm:py-16 bg-slate-900 text-white relative overflow-hidden" ref={ref}>
      {/* Premium background pattern and shapes */}
      {/* Subtle dot pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>
      {/* Faint premium SVG shapes */}
      <svg className="absolute left-[-120px] top-[-80px] w-[320px] h-[320px] opacity-10" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="160" cy="160" r="120" stroke="#fff" strokeWidth="2" />
        <circle cx="160" cy="160" r="80" stroke="#fff" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="40" stroke="#fff" strokeWidth="1" />
      </svg>
      <svg className="absolute right-[-100px] bottom-[-60px] w-[220px] h-[220px] opacity-10" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="180" height="180" rx="40" stroke="#fff" strokeWidth="2" />
        <rect x="60" y="60" width="100" height="100" rx="20" stroke="#fff" strokeWidth="1.5" />
      </svg>

      {/* End premium shapes */}
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Reaching New Heights
          </h2>
          <p className="text-lg text-gray-300">
            Growing Our Clients To...
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              {/* Icon with Pulse Animation */}
              <motion.div 
                className="flex justify-center mb-4"
                animate={hasAnimated ? {
                  scale: [1, 1.05, 1],
                } : { scale: 1 }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.8,
                  ease: "easeInOut"
                }}
              >
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-xl shadow-black/20">
                  <stat.icon className="w-8 h-8 nalu-heading-gradient" />
                </div>
              </motion.div>

              {/* Number Counter */}
              <div className="text-4xl md:text-5xl font-bold mb-2 nalu-heading-gradient flex items-center justify-center">
                <Counter 
                  from={0} 
                  to={stat.number} 
                  duration={2} 
                  isAnimating={hasAnimated}
                  delay={index * 0.1}
                />
                
                {/* Plus Sign - Fade in after number completes */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={hasAnimated ? { opacity: 1 } : { opacity: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: (index * 0.1) + 2.2, // After number animation + 200ms
                    ease: "easeOut"
                  }}
                >
                  {stat.suffix}
                </motion.span>
              </div>

              {/* Label - Slide up after numbers finish */}
              <motion.div 
                className="text-xl text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.6,
                  delay: (index * 0.1) + 2.4, // After number animation + 400ms
                  ease: "easeOut"
                }}
              >
                {stat.label}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Counter Component
function Counter({ from, to, duration, isAnimating, delay }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!isAnimating) return;

    const timer = setTimeout(() => {
      let startTime = null;
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(from + (to - from) * easeOut);
        
        setCount(currentCount);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [from, to, duration, isAnimating, delay]);

  return <span>{count}</span>;
}