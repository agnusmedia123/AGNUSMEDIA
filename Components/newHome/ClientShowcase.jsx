import React from 'react';
import { motion } from 'framer-motion';

export default function ClientShowcase() {
  return (
    <section className="w-full pt-32 pb-12 px-4 flex flex-col items-center text-center bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">

      
      <div className="max-w-3xl mx-auto relative flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full"
        >
          <h2 className="intervogue-clean text-4xl md:text-5xl font-bold text-slate-900 mb-6 relative">
            Planning, Producing & Promoting Your Podcast From{' '}
            <span className="nalu-heading-gradient relative">
              <span className="no-watermark">Start-to-Finish</span>
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-xl rounded-lg -z-10"></div>
            </span>
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full"
        >
          <p className="text-xl md:text-2xl font-medium text-slate-600 max-w-2xl mx-auto relative">
            Working with Clients to Create Premium Podcasts That Drive Engagement and Boost Brand Recognition.
          </p>
        </motion.div>
        

      </div>
    </section>
  );
}
