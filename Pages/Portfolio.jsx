import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ children }) => (
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 text-black">
    <span className="nalu-heading-gradient">{children}</span>
  </h2>
);

const SectionSubheading = ({ children }) => (
  <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto font-light text-xl md:text-2xl">{children}</p>
);

const PlaceholderImg = ({ className }) => (
  <div className={`bg-slate-200 rounded-xl flex items-center justify-center text-black text-2xl font-bold ${className}`}>IMG</div>
);

// Optimized video component with lazy loading
const OptimizedVideo = ({ src, className, ...props }) => {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (videoRef.current && !videoRef.current.src) {
            videoRef.current.src = src;
            videoRef.current.load();
          }
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      autoPlay={isInView}
      playsInline
      controls={false}
      style={{ pointerEvents: 'none' }}
      onCanPlay={() => setIsLoaded(true)}
      {...props}
    />
  );
};

function Portfolio() {
  // Animation refs and state
  const shortformMarqueeRef = useRef(null);
  const infographicsMarqueeRef = useRef(null);
  const thumbnailsMarqueeRef = useRef(null);
  const resultsMarqueeRef = useRef(null);
  
  const [shortformDuration, setShortformDuration] = useState(30);
  const [infographicsDuration, setInfographicsDuration] = useState(30);
  const [thumbnailsDuration, setThumbnailsDuration] = useState(30);
  const [resultsDuration, setResultsDuration] = useState(30);

  // Optimized resize handler with debouncing
  const handleResize = useCallback(() => {
    const updateDuration = (ref, setDuration) => {
      if (ref.current) {
        const width = ref.current.offsetWidth;
        const duration = Math.max(30, width / 25); // Slightly faster for better performance
        setDuration(duration);
      }
    };

    updateDuration(shortformMarqueeRef, setShortformDuration);
    updateDuration(infographicsMarqueeRef, setInfographicsDuration);
    updateDuration(thumbnailsMarqueeRef, setThumbnailsDuration);
    updateDuration(resultsMarqueeRef, setResultsDuration);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  // Optimized resize listener with debouncing
  useEffect(() => {
    let timeoutId;
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleResize, 100);
    };

    handleResize();
    window.addEventListener('resize', debouncedResize);
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(timeoutId);
    };
  }, [handleResize]);

  // Reduced video arrays for better performance
  const shortformVideos = [
    "/videos/reel videos/reel 1.mp4",
    "/videos/reel videos/reel 2.mp4",
    "/videos/reel videos/reel 3.mp4",
    "/videos/reel videos/reel 4.mp4",
    "/videos/reel videos/reel 5.mp4",
    "/videos/reel videos/reel 6.mp4"
  ];

  const infographicsVideos = [
    "/videos/client-videos/1.mp4",
    "/videos/client-videos/2.mp4",
    "/videos/client-videos/3.mp4",
    "/videos/client-videos/4.mp4"
  ];

  const thumbnailImages = [
    "/videos/images for client/1.jpg",
    "/videos/images for client/2.jpg",
    "/videos/images for client/3.jpg",
    "/videos/images for client/4.jpg",
    "/videos/images for client/7.jpg"
  ];

  const resultImages = [
    "/videos/results/1.jpg",
    "/videos/results/2.jpg",
    "/videos/results/3.jpg",
    "/videos/results/4.jpeg",
    "/videos/results/5.jpeg",
    "/videos/results/6.jpeg",
    "/videos/results/7.jpeg",
    "/videos/results/8.jpeg"
  ];

  const clientProfiles = [
    { name: "Moe Abbassi", followers: "15k", avatar: "/Moe Abbassi.jpg" },
    { name: "Jatz Naran", followers: "238k", avatar: "/Jatz Naran.jpg" },
    { name: "Chris Bates", followers: "3k", avatar: "/Chris Bates.jpg" },
    { name: "Shawn Feurer", followers: "34.4k", avatar: "/Shawan Feurer.jpg" },
    { name: "Ben Azadi", followers: "310k", avatar: "/The Ben Azadi.jpg" },
    { name: "Josh Forti", followers: "23k", avatar: "/Josh Forti.jpg" }
  ];

  // Create optimized marquee content with fewer duplicates
  const createMarqueeContent = (items, count = 3) => {
    const content = [];
    for (let i = 0; i < count; i++) {
      content.push(...items);
    }
    return content;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Short Form Content */}
      <section className="w-full pt-32 pb-8 px-4 animate-on-scroll">
        <SectionHeading>Short Form Content</SectionHeading>
        <SectionSubheading>
          Crafting viral-worthy shorts optimised for gen-z mobile-first consumption. Generating millions of views & impressions.
        </SectionSubheading>
        <div className="relative w-full overflow-hidden py-8 marquee-container">
          <div
            ref={shortformMarqueeRef}
            className="w-full overflow-hidden"
          >
            <div
              className="flex items-center marquee-content"
              style={{
                gap: '32px',
                minWidth: shortformMarqueeRef.current ? `${shortformMarqueeRef.current.offsetWidth * 2}px` : undefined,
                width: 'max-content',
                animation: `marquee ${shortformDuration}s linear infinite`,
                animationPlayState: 'running',
              }}
            >
              {createMarqueeContent(shortformVideos, 3).map((video, i) => (
                <div key={i} className="w-[300px] h-[533px] bg-black shadow-lg border-2 border-white flex items-center justify-center rounded-3xl overflow-hidden video-container video-container-vertical">
                  <OptimizedVideo
                    src={video}
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translate3d(-50%, 0, 0); }
              100% { transform: translate3d(0, 0, 0); }
            }
          `}</style>
        </div>
      </section>

      {/* Premium Audio & Podcast Editing */}
      <section className="w-full pb-8 px-4 animate-on-scroll">
        <SectionHeading>Premium Audio & Podcast Editing</SectionHeading>
        <SectionSubheading>
          From podcast trailers to professional audio mastering and dynamic video editing — we craft every piece to perform.
        </SectionSubheading>
        <div className="relative w-full overflow-hidden py-8 marquee-container">
          <div
            ref={infographicsMarqueeRef}
            className="w-full overflow-hidden"
          >
            <div
              className="flex items-center marquee-content"
              style={{
                gap: '32px',
                minWidth: infographicsMarqueeRef.current ? `${infographicsMarqueeRef.current.offsetWidth * 2}px` : undefined,
                width: 'max-content',
                animation: `marquee-right ${infographicsDuration}s linear infinite`,
                animationPlayState: 'running',
              }}
            >
              {createMarqueeContent(infographicsVideos, 3).map((video, i) => (
                <div key={i} className="w-[533px] h-[300px] rounded-3xl overflow-hidden bg-black shadow-lg border-2 border-white flex items-center justify-center video-container video-container-horizontal">
                  <OptimizedVideo
                    src={video}
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee-right {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
          `}</style>
        </div>
      </section>

      {/* Thumbnail Design */}
      <section className="w-full pb-8 px-4 animate-on-scroll">
        <SectionHeading>Thumbnail Design</SectionHeading>
        <SectionSubheading>
          Eye-catching thumbnails that drive clicks and increase viewership
        </SectionSubheading>
        <div className="relative w-full overflow-hidden py-8 marquee-container">
          <div
            ref={thumbnailsMarqueeRef}
            className="w-full overflow-hidden"
          >
            <div
              className="flex items-center marquee-content"
              style={{
                gap: '32px',
                minWidth: thumbnailsMarqueeRef.current ? `${thumbnailsMarqueeRef.current.offsetWidth * 2}px` : undefined,
                width: 'max-content',
                animation: `marquee ${thumbnailsDuration}s linear infinite`,
                animationPlayState: 'running',
              }}
            >
              {createMarqueeContent(thumbnailImages, 3).map((image, i) => (
                <div key={i} className="min-w-[400px] h-64 rounded-3xl overflow-hidden bg-white shadow-lg border-2 border-white flex items-center justify-center">
                  <img
                    src={image}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-full object-cover rounded-3xl"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guest Research & Bookings */}
      <section className="w-full pb-8 px-4 animate-on-scroll">
        <SectionHeading>Guest Research & Bookings</SectionHeading>
        <SectionSubheading>
          Working closely with our clients to secure premium talent for their shows.
        </SectionSubheading>
        
        {/* Client Profiles */}
        <div className="flex justify-center items-center gap-12 py-16 flex-wrap">
          {clientProfiles.map((client, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-4 shadow-xl border-4 border-white">
                <img
                  src={client.avatar}
                  alt={client.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{client.name}</h3>
              <p className="text-slate-600 text-base font-medium">{client.followers} followers</p>
            </div>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className="w-full pb-8 px-4 animate-on-scroll">
        <SectionHeading>Results</SectionHeading>
        <SectionSubheading>
          Real results from real clients - see the impact of our content strategy
        </SectionSubheading>
        <div className="py-8">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 max-w-6xl mx-auto space-y-4 md:space-y-6">
            {resultImages.map((image, i) => (
              <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden bg-white shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300 mb-4 md:mb-6">
                <img
                  src={image}
                  alt={`Result ${i + 1}`}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Portfolio; 