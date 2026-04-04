
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  useEffect(() => {
    // Load Calendly script dynamically
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => {
      console.log('Calendly script loaded');
      // Force widget to load
      if (window.Calendly) {
        window.Calendly.initInlineWidget({
          url: 'https://calendly.com/agnusmedia/introduction-call',
          parentElement: document.querySelector('.calendly-inline-widget'),
          minWidth: '320px',
          height: '700px'
        });
        
        // Add CSS to blend the iframe with background
        const style = document.createElement('style');
        style.textContent = `
          .calendly-inline-widget iframe {
            border: none !important;
            background: transparent !important;
            border-radius: 8px !important;
          }
          .calendly-inline-widget {
            background: transparent !important;
            border: none !important;
          }
        `;
        document.head.appendChild(style);
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <section className="py-20 sm:py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="bg-[#161A2C] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Launch or Grow Your <span className="nalu-heading-gradient">Podcast</span>
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Book a call and we'll map out your podcast growth strategy together.
            </p>
          </div>
          
          <div className="mt-12">
            {/* Calendly inline widget */}
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/agnusmedia/introduction-call" 
              style={{
                minWidth: '320px', 
                height: '700px',
                border: 'none',
                borderRadius: '8px',
                overflow: 'hidden',
                backgroundColor: 'transparent'
              }}
            ></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
