import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

export default function CaseStudies() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="block text-xs font-semibold tracking-widest uppercase mb-3 nalu-heading-gradient">
              Our Case Studies
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
              Trusted Partnerships. <span className="nalu-heading-gradient">Proven Impact.</span>
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Take a look at some of our client success stories.
            </p>
          </motion.div>

          {/* Case Study Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.18)] hover:shadow-[0_30px_80px_-10px_rgba(0,0,0,0.25)] transition-shadow duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 md:min-h-[420px]">

              {/* Left: Text */}
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 leading-tight">
                  Mike Thurston — The Way Forward Podcast
                </h2>
                <p className="text-slate-500 text-base leading-relaxed mb-10">
                  Produced as a pilot collaboration at the podcast's request to showcase Agnus Media's end-to-end podcast production and scaling system
                </p>
                <div>
                  <a
                    href="https://drive.google.com/file/d/1DzSAciLxpFmBBztDZTK3BcXH56ubwvnu/view"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 nalu-button-gradient px-7 py-3.5 rounded-full font-semibold text-base text-white transition-all duration-200"
                  >
                    Read more <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Right: Thumbnail */}
              <div className="overflow-hidden flex items-center justify-center min-h-[280px] md:min-h-0">
                <img
                  src="/mike-thurston-thumbnail.jpg"
                  alt="Mike Thurston case study thumbnail"
                  className="w-full h-auto rounded-2xl"
                />
              </div>

            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
