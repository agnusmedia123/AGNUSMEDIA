import React from 'react';
import { Button } from '../../src/components/ui/button';
import { useInView } from 'react-intersection-observer';
import { useRef, useEffect, useState } from 'react';

export default function Hero() {
  const clientNames = [
    "Shawn Feurer",
    "Moe Abbassi",
    "Jatz Naran",
    "Ben Azadi",
    "Josh Forti",
    "Chris Bates"
  ];

  const clientLogos = [
    { src: '/Chris Bates.jpg', alt: 'Chris Bates', name: 'Chris Bates', followers: '3k' },
    { src: '/Jatz Naran.jpg', alt: 'Jatz Naran', name: 'Jatz Naran', followers: '238k' },
    { src: '/Josh Forti.jpg', alt: 'Josh Forti', name: 'Josh Forti', followers: '23k' },
    { src: '/Moe Abbassi.jpg', alt: 'Moe Abbassi', name: 'Moe Abbassi', followers: '15k' },
    { src: '/Shawan Feurer.jpg', alt: 'Shawan Feurer', name: 'Shawan Feurer', followers: '34.4k' },
    { src: '/The Ben Azadi.jpg', alt: 'The Ben Azadi', name: 'The Ben Azadi', followers: '310k' }
  ];

  const gapPx = 80; // Adjust for spacing
  const logoSize = 80; // px
  const marqueeRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(20);

  // Triple the logos for extra coverage
  const logos = [...clientLogos, ...clientLogos, ...clientLogos];

  useEffect(() => {
    function handleResize() {
      if (marqueeRef.current) {
        const width = marqueeRef.current.offsetWidth;
        setDuration(Math.max(15, width / 60)); // 60px/sec, min 15s
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center items-center text-white overflow-hidden">

      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/hero-bg-curves.svg')"}}></div>
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="intervogue-clean text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight">
          We launch and grow podcasts for
          <br className="hidden sm:block" />
          <span className="gradient-text-animate">Venture Capital Firms, founders & B2B tech companies</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto text-gray-300 leading-relaxed px-2 sm:px-0">
          Agnus Media is the strategic podcast partner for venture capital firms, AI & B2B Tech companies, founders that want to turn podcast into leverage — whether by starting a new podcast or optimizing an existing one
        </p>
        <div className="mt-8 sm:mt-10">
          <Button 
            className="nalu-button-gradient rounded-full px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold neon-glow magnetic-hover shadow-2xl hover:shadow-3xl min-h-[44px] sm:min-h-[56px]"
            onClick={() => window.open('https://calendly.com/agnusmedia/introduction-call', '_blank')}
          >
            Let's Get Started
          </Button>
        </div>
      </div>

      <div className="relative z-10 mt-16 sm:mt-20 md:mt-32 w-full max-w-5xl px-4 sm:px-6 lg:px-8 overflow-hidden">
        <p className="text-center text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">Client Associations Include</p>
        <div className="relative w-full overflow-hidden py-4 sm:py-8">
          {/* Gradient fade edges */}
          <div className="pointer-events-none absolute top-0 left-0 h-full w-8 sm:w-16 z-30"
            style={{background: "linear-gradient(to right, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.0) 100%)"}}
          />
          <div className="pointer-events-none absolute top-0 right-0 h-full w-8 sm:w-16 z-30"
            style={{background: "linear-gradient(to left, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.0) 100%)"}}
          />
          <div
            ref={marqueeRef}
            className="w-full overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="flex items-center"
              style={{
                gap: `clamp(20px, 4vw, ${gapPx}px)`,
                minWidth: marqueeRef.current ? `${marqueeRef.current.offsetWidth * 2}px` : undefined,
                width: 'max-content',
                animation: `marquee ${duration}s linear infinite`,
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
            >
              {logos.map((logo, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center"
                  style={{ minWidth: Math.min(logoSize, 60) }}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow-lg bg-white"
                    style={{ 
                      width: Math.min(logoSize, 60), 
                      height: Math.min(logoSize, 60),
                      minWidth: '60px',
                      minHeight: '60px'
                    }}
                  />
                  <div className="mt-2 text-center">
                    <div className="text-white/90 font-semibold text-xs sm:text-sm whitespace-nowrap">
                      {logo.name}
                    </div>
                    <div className="text-white/60 font-medium text-xs whitespace-nowrap">
                      {logo.followers} followers
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
        </div>
      </div>

      <style>{`
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}