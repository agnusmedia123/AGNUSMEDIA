import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

export default function CaseStudies() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="py-20 sm:py-32 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="inline-block text-sm font-semibold text-indigo-500 tracking-widest uppercase mb-4">
            Our Case Studies
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Trusted Partnerships. <span className="nalu-heading-gradient">Proven Impact.</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Take a look at some of our client success stories.
          </p>
        </motion.div>

        {/* Case Study Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Left: Text content */}
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
                Mike Thurston — The Way Forward Podcast
              </h3>
              <p className="text-slate-500 text-base leading-relaxed mb-8">
                Produced as a pilot collaboration at the podcast's request to showcase Agnus Media's end-to-end podcast production and scaling system
              </p>
              <div>
                <button className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-slate-700 transition-colors duration-200">
                  Read more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Thumbnail placeholder */}
            <div className="relative min-h-[300px] md:min-h-[380px] bg-slate-200 flex items-center justify-center">
              <div className="text-slate-400 text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-300 flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm font-medium">Thumbnail coming soon</p>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
