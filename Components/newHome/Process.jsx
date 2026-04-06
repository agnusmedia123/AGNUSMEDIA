import React, { memo } from 'react';
import { CheckCircle, SlidersHorizontal, Mic, Speaker } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../src/components/ui/card';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Process = memo(() => {
  const processSteps = [
    {
      icon: SlidersHorizontal,
      title: 'Planning',
      items: ['Podcast Consulting & Positioning', 'Brand & Visual Identity', 'Audience & Market Research', 'Show Concept & Launch Plan', 'Performance Tracking & Analytics'],
      align: 'right',
      isDark: true,
    },
    {
      icon: Mic,
      title: 'Production',
      items: ['Pro Audio & Video Editing', 'SEO Show Notes', 'Scriptwriting & Host Prep'],
      align: 'left',
      isDark: false,
    },
    {
      icon: Speaker,
      title: 'Promotion',
      items: ['Content Repurposing', 'Social Media Management', 'Episode Branding', 'Marketing & Distribution Strategy'],
      align: 'right',
      isDark: false,
    }
  ];

  // Single intersection observer for the entire section
  const [sectionRef, sectionInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-50px 0px'
  });

  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Premium background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.03),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.03),transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={sectionRef}>
        <div className="text-center">
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
          Our 3-Step <span className="nalu-heading-gradient">Launch</span> & <span className="nalu-heading-gradient">Growth</span> Process
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-slate-600 leading-relaxed">
            Agnus Media is the strategic podcast partner for venture capital firms, AI & B2B Tech companies, founders that want to turn podcast into leverage — whether by starting a new podcast or optimizing an existing one.
          </p>
        </div>

        <div className="mt-20 relative">
          {/* Enhanced vertical timeline */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-indigo-400 to-transparent transform -translate-x-1/2 hidden md:block"></div>
          
          <div className="space-y-16 md:space-y-0">
            {processSteps.map((step, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center w-full my-12 ${step.align === 'right' ? 'md:justify-end' : 'md:justify-start'}`}>
                <div className={`w-full md:w-5/12 ${step.align === 'right' ? 'md:order-1' : 'md:-order-1'}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                      ease: "easeOut"
                    }}
                  >
                    <Card className={`
                      rounded-3xl border-none transition-all duration-500 hover:scale-105 group
                      ${step.isDark 
                        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl shadow-black/40 hover:shadow-3xl hover:shadow-black/50' 
                        : 'bg-white/90 backdrop-blur-sm text-slate-900 shadow-2xl shadow-slate-400/30 hover:shadow-3xl hover:shadow-slate-500/40'
                      }
                      relative overflow-hidden
                    `}>
                      
                      {/* Enhanced shadow layers */}
                      <div className={`absolute -inset-1 rounded-3xl ${step.isDark ? 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20' : 'bg-gradient-to-br from-indigo-200/30 to-purple-200/30'} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>
                      
                      <CardHeader className="relative">
                        <CardTitle className="flex items-center gap-4 text-2xl font-bold">
                          <div className={`
                            w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg
                            ${step.isDark 
                              ? 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 shadow-indigo-500/30' 
                              : 'bg-gradient-to-br from-indigo-100 to-purple-100 border border-indigo-200/50 shadow-indigo-200/50'
                            }
                          `}>
                            <step.icon className={`w-7 h-7 ${step.isDark ? 'text-indigo-300' : 'text-indigo-600'}`} />
                          </div>
                          {step.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="relative">
                        <ul className="space-y-4">
                          {step.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-4 group/item">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md shadow-green-500/30">
                                <CheckCircle className="w-4 h-4 text-white" />
                              </div>
                              <span className={`${step.isDark ? 'text-gray-200' : 'text-slate-700'} leading-relaxed`}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
                {/* Connecting lines from dots to cards (behind, longer, premium) */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-0 hidden md:block" style={{ top: `calc(${15 + index * 35}% + 20px)` }}>
                  {step.align === 'right' ? (
                    <div className="w-20 h-0.5 rounded-full bg-gradient-to-r from-indigo-400 to-transparent translate-x-6"></div>
                  ) : (
                    <div className="w-20 h-0.5 rounded-full bg-gradient-to-l from-indigo-400 to-transparent -translate-x-6"></div>
                  )}
                </div>
                {/* Enhanced timeline dot (z-10, above line) */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-4 border-white absolute left-1/2 transform -translate-x-1/2 z-10 hidden md:block shadow-lg shadow-indigo-500/30" style={{ top: `${15 + index * 35}%` }}>
                  <div className="w-full h-full rounded-full bg-white/20 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

Process.displayName = 'Process';

export default Process;