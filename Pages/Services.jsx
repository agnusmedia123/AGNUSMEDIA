import React, { useEffect, useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

function ServicesHero() {
  return (
    <section className="max-w-3xl mx-auto pt-20 sm:pt-24 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 flex flex-col items-center text-center">
      <h1 className="intervogue-clean text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-black animate-fade-in-up leading-tight">
        Planning, Producing & Promoting Your Podcast From <span className="nalu-heading-gradient nalu-gradient-underline"><span className="no-watermark">Start-to-Finish</span></span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light mb-4 max-w-xl mx-auto text-black animate-fade-in-up animate-stagger-1 leading-relaxed">
        Working with Clients to Create Premium Podcasts That Drive Engagement and Boost Brand Recognition.
      </p>
    </section>
  );
}

// Add a premium separator component
const PremiumSeparator = () => (
  <div className="w-full flex justify-center animate-fade-in-up animate-stagger-2">
    <div className="h-1 w-40 rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 shadow-lg opacity-80 mb-12 animate-gradient" />
  </div>
);

function SpecialiseGrid() {
  // Card data as in the screenshot, with unique icons
  const cards = [
    {
      icon: (
        // Consultancy: briefcase
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500"><rect x="6" y="10" width="20" height="12" rx="3" /><path d="M10 10V8a6 6 0 0 1 12 0v2" /></svg>
      ),
      title: 'Consultancy',
      desc: 'Discovering industry trends and formulating a winning launch strategy.'
    },
    {
      icon: (
        // Audio & Video Editing: microphone
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500"><rect x="10" y="6" width="12" height="16" rx="6" /><path d="M16 22v4M12 26h8" /></svg>
      ),
      title: 'Audio & Video Editing',
      desc: 'Premium production, studio-level sound and captivating video content.'
    },
    {
      icon: (
        // Podcast & Brand Growth: graph
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500"><path d="M6 26V14M14 26V8M22 26v-6M30 26V18" /><path d="M4 26h24" /></svg>
      ),
      title: 'Podcast & Brand Growth',
      desc: 'Amplifying your message and reach with data-driven marketing strategies and SEO.'
    },
    {
      icon: (
        // Guest Research: magnifier
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-500"><circle cx="14" cy="14" r="8" /><path d="M22 22l6 6" /></svg>
      ),
      title: 'Guest Research',
      desc: 'Researching and inviting industry-relevant talent and guests to your podcast.'
    },
    {
      icon: (
        // Full Content Repurposing: layers
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-500"><path d="M16 6l10 6-10 6-10-6z" /><path d="M6 18l10 6 10-6" /></svg>
      ),
      title: 'Full Content Repurposing',
      desc: 'Turning your podcast into a multi-channel content engine for audience engagement at scale.'
    },
    {
      icon: (
        // Podcast & Brand Growth (again): rocket
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-500"><path d="M16 4l4 8-4 4-4-4z" /><path d="M16 12v12" /><circle cx="16" cy="24" r="2" /></svg>
      ),
      title: 'Podcast & Brand Growth',
      desc: 'Amplifying your message and reach with data-driven marketing strategies and SEO.'
    },
    {
      icon: (
        // Script-Writing & Episode Preparation: document
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan-500"><rect x="8" y="6" width="16" height="20" rx="2" /><path d="M12 10h8M12 14h8M12 18h4" /></svg>
      ),
      title: 'Script-Writing & Episode Preparation',
      desc: 'Helping hosts outline thought-provoking and original episode content with tailored interview frameworks.'
    },
    {
      icon: (
        // SEO-Optimised Show Notes & Timestamps: clock
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan-500"><circle cx="16" cy="16" r="12" /><path d="M16 10v6l4 2" /></svg>
      ),
      title: 'SEO-Optimised Show Notes & Timestamps',
      desc: 'Optimising show notes content and metadata to improve visibility and search engine rankings.'
    },
    {
      icon: (
        // Host personal branding: user
        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan-500"><circle cx="16" cy="12" r="6" /><path d="M4 28c0-4 8-6 12-6s12 2 12 6" /></svg>
      ),
      title: 'Host personal branding',
      desc: 'Build your personal brand through content repurposing across owned platforms.'
    },
  ];

  return (
    <>
      <PremiumSeparator />
      <section className="max-w-5xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 text-black animate-fade-in-up">
          Here's what we <span className="nalu-heading-gradient nalu-gradient-underline">specialise in</span>
        </h2>
        <p className="text-center text-slate-600 font-light text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 max-w-2xl mx-auto animate-fade-in-up animate-stagger-1 leading-relaxed">
          Whether you're looking to improve specific areas of your podcast or in need of a complete start-to-finish, we have you covered…
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Column Headings */}
          <div className="text-center mb-4 md:mb-0 animate-fade-in-up animate-stagger-2">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2">Planning</h3>
          </div>
          <div className="text-center mb-4 md:mb-0 animate-fade-in-up animate-stagger-3">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2">Production</h3>
          </div>
          <div className="text-center mb-4 md:mb-0 animate-fade-in-up animate-stagger-4">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2">Promotion</h3>
          </div>
          {/* Cards */}
          {cards.map((card, i) => (
            <div key={i} className={`bg-white rounded-xl p-4 sm:p-8 flex flex-col items-start gap-3 sm:gap-4 min-h-[160px] sm:min-h-[200px] group services-box shadow-lg animate-fade-in-up animate-stagger-${i + 5}`} style={{ boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
              <div className="services-icon group-hover:scale-110">{card.icon}</div>
              <div className="font-semibold text-base sm:text-lg text-black mb-1">{card.title}</div>
              <div className="text-slate-600 text-xs sm:text-sm">{card.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function WhyChooseUs() {
  return (
    <section className="max-w-5xl mx-auto py-12 px-4">
      {/* Centered Heading and Subheading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up"><span className="text-black">Why</span> <span className="nalu-heading-gradient">Choose Us</span></h2>
        <p className="text-xl md:text-2xl font-light text-slate-600 animate-fade-in-up animate-stagger-1">Here's a snippet of what you can count on when working with nalu:</p>
      </div>
      
      {/* Content */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 flex justify-center animate-fade-in-left">
          <div className="w-full max-w-md aspect-video bg-slate-200 rounded-2xl flex items-center justify-center animate-float overflow-hidden">
            <img src="/videos/images for client/5.jpg" alt="Why Choose Us" className="w-full h-full object-cover rounded-2xl" />
          </div>
        </div>
        <div className="flex-1 animate-fade-in-right">
          <div className="space-y-6">
            <div className="flex items-start gap-4 animate-fade-in-up animate-stagger-1">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center icon-hover">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2 text-lg">Comprehensive Services:</h3>
                <p className="text-slate-700 text-base">We offer a complete solution for podcasters that are serious about growth.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 animate-fade-in-up animate-stagger-2">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center icon-hover">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2 text-lg">Premium Quality</h3>
                <p className="text-slate-700 text-base">Crafting the best podcast content that consistently achieves high CTR, extensive reach and the highest engagement metrics.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 animate-fade-in-up animate-stagger-3">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center icon-hover">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2 text-lg">Powerful Networking Leverage</h3>
                <p className="text-slate-700 text-base">We facilitate high-profile guest appearances and strategic collaborations that boost your podcast's credibility and expand its reach.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 animate-fade-in-up animate-stagger-4">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center icon-hover">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2 text-lg">Personal Brand Development</h3>
                <p className="text-slate-700 text-base">Here at Agnus Media, we ensure that your personal brand grows alongside your podcast. We create tailored content strategies for platforms like LinkedIn and X, enhancing your thought leadership and credibility.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 animate-fade-in-up animate-stagger-5">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center icon-hover">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2 text-lg">Data Driven Marketing</h3>
                <p className="text-slate-700 text-base">We know what works, using our extensive experience in research marketing to craft viral worthy posts.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionsSection() {
  return (
    <section className="max-w-5xl mx-auto py-12 px-4 flex flex-col md:flex-row items-center gap-8">
      <div className="flex-1 animate-fade-in-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="text-black">From beginner to professionals,</span> <span className="nalu-heading-gradient">we have solutions for everyone</span></h2>
        <p className="intervogue-clean text-slate-600 mb-4">While our full, <span className="no-watermark">end-to-end</span> workflow is reserved for selected qualified clients, we offer a range of individual services to all podcasters! Whether it’s content creation, episode production or promotion, we’re here to help.</p>
        <button className="nalu-button-gradient px-6 py-2 rounded-full font-semibold hover-lift">See More</button>
      </div>
      <div className="flex-1 flex justify-center animate-fade-in-right">
        <div className="w-full max-w-md aspect-video bg-slate-200 rounded-2xl flex items-center justify-center animate-float overflow-hidden">
          <img src="/videos/images for client/6.jpg" alt="Solutions" className="w-full h-full object-cover rounded-2xl" />
        </div>
      </div>
    </section>
  );
}

function GrowPodcastForm() {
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
        <div 
          className="bg-[#161A2C] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Grow your <span className="nalu-heading-gradient">podcast</span>
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              * Share as much detail as you can and we'll be in touch within 1 business day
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
        </div>
      </div>
    </section>
  );
}

function Services() {
  useEffect(() => {
    // Optimized Intersection Observer for scroll-triggered animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animate-active')) {
          // Use requestAnimationFrame for smooth DOM updates
          requestAnimationFrame(() => {
            entry.target.classList.add('animate-active');
          });
          // Unobserve immediately for better performance
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right, .animate-scale-in');
    animatedElements.forEach(el => {
      if (!el.classList.contains('animate-active')) {
        observer.observe(el);
      }
    });

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen relative overflow-hidden">

      
      <ServicesHero />
      <SpecialiseGrid />
      <WhyChooseUs />
      <SolutionsSection />
      <GrowPodcastForm />
    </div>
  );
}

export default Services; 