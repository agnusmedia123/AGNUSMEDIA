
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '../../src/components/ui/card';
import { PlayCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';

// Optimized video component with lazy loading
const OptimizedVideo = ({ video, thumbnailFrame, title }) => {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      // Lazy load video when in viewport
      const obs = new window.IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (!videoRef.current.src) {
              videoRef.current.src = video;
              videoRef.current.load();
              // Seek to thumbnail frame if specified
              if (thumbnailFrame) {
                videoRef.current.onloadedmetadata = () => {
                  videoRef.current.currentTime = thumbnailFrame;
                  videoRef.current.pause();
                  videoRef.current.onseeked = () => {
                    videoRef.current.play().catch(() => {});
                  };
                };
              }
              // Error handling
              videoRef.current.onerror = () => setShowFallback(true);
              videoRef.current.onstalled = () => setShowFallback(true);
            }
          }
        });
      }, { threshold: 0.2, rootMargin: '50px' });
      obs.observe(videoRef.current);
      return () => {
        if (videoRef.current) obs.unobserve(videoRef.current);
      };
    }
  }, [video, thumbnailFrame]);

  return (
    <div className="relative w-full h-full bg-black video-container">
      {!isLoaded && !showFallback && (
        <div className="loading-spinner absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {showFallback ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <span className="text-gray-500">Thumbnail unavailable</span>
        </div>
      ) : (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted
          loop
          autoPlay={isInView}
          playsInline
          preload="none"
          data-src={video}
          controls={false}
          style={{ pointerEvents: 'none' }}
          onCanPlay={() => { setIsLoaded(true); setShowFallback(false); }}
        />
      )}
    </div>
  );
};

export default function Portfolio() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
    rootMargin: '-50px 0px'
  });
  const [selectedCategory, setSelectedCategory] = useState('shortform');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [imageLoadCount, setImageLoadCount] = useState(0);
  
  // Animation refs and state
  const podcastMarqueeRef = useRef(null);
  const thumbnailsMarqueeRef = useRef(null);
  const [podcastDuration, setPodcastDuration] = useState(30);
  const [thumbnailsDuration, setThumbnailsDuration] = useState(25);

  const categories = [
    { id: 'shortform', label: 'Short Form' },
    { id: 'podcast', label: 'Podcast' },
    { id: 'thumbnail', label: 'Thumbnail' }
  ];

  const portfolioItems = [
    { id: 1, video: "/videos/reel videos/reel 1.mp4", thumbnailFrame: 1, title: "Reel 1", category: 'shortform' },
    { id: 2, video: "/videos/reel videos/reel 2.mp4", thumbnailFrame: 1, title: "Reel 2", category: 'shortform' },
    { id: 3, video: "/videos/reel videos/reel 3.mp4", thumbnailFrame: 1, title: "Reel 3", category: 'shortform' },
    { id: 4, video: "/videos/reel videos/reel 4.mp4", thumbnailFrame: 1, title: "Reel 4", category: 'shortform' },
    { id: 5, video: "/videos/reel videos/reel 5.mp4", thumbnailFrame: 1, title: "Reel 5", category: 'shortform' },
    { id: 6, video: "/videos/reel videos/reel 6.mp4", thumbnailFrame: 1, title: "Reel 6", category: 'shortform' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  // Create optimized marquee content with fewer duplicates
  const createMarqueeContent = (items, count = 3) => {
    const content = [];
    for (let i = 0; i < count; i++) {
      content.push(...items);
    }
    return content;
  };

  // Duplicate items for seamless loop
  const loopedItems = createMarqueeContent(filteredItems, 3);

  const handleImageLoad = () => {
    setImageLoadCount(prev => prev + 1);
  };

  useEffect(() => {
    if (imageLoadCount >= portfolioItems.length) {
      setIsLoading(false);
    }
  }, [imageLoadCount, portfolioItems.length]);

  // Optimized resize handler with debouncing
  const handleResize = useCallback(() => {
    if (podcastMarqueeRef.current) {
      const width = podcastMarqueeRef.current.offsetWidth;
      setPodcastDuration(Math.max(30, width / 25)); // Slightly faster for better performance
    }
    if (thumbnailsMarqueeRef.current) {
      const width = thumbnailsMarqueeRef.current.offsetWidth;
      setThumbnailsDuration(Math.max(25, width / 30)); // Slightly faster for thumbnails
    }
  }, []);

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

  const openLightbox = (item) => {
    setSelectedImage(item);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImage(filteredItems[prevIndex]);
  };

  const clientThumbnails = [
    { src: '/videos/images for client/1.jpg', alt: 'Client 1' },
    { src: '/videos/images for client/2.jpg', alt: 'Client 2' },
    { src: '/videos/images for client/3.jpg', alt: 'Client 3' },
    { src: '/videos/images for client/4.jpg', alt: 'Client 4' },
  ];

  const podcastVideos = [
    { src: '/videos/client-videos/1.mp4', alt: 'Podcast 1' },
    { src: '/videos/client-videos/2.mp4', alt: 'Podcast 2' },
    { src: '/videos/client-videos/3.mp4', alt: 'Podcast 3' },
    { src: '/videos/client-videos/4.mp4', alt: 'Podcast 4' },
  ];

  // Create optimized marquee content with fewer duplicates
  const loopedPodcastVideos = createMarqueeContent(podcastVideos, 3);
  const loopedThumbnails = createMarqueeContent(clientThumbnails, 3);

  return (
    <section className="py-20 sm:py-32 bg-slate-50 text-slate-900 w-full" ref={ref}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.5,
              delay: 0.1,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            Quality that <span className="nalu-heading-gradient">speaks for itself</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            Maximising show engagement & visibility through Content that speaks to your audience
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.5,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          <div className="flex gap-2 bg-white rounded-full p-2 shadow-lg">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative px-6 py-3 rounded-full font-medium transition-colors duration-300 ${
                  selectedCategory === category.id 
                    ? 'text-white bg-indigo-600' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
                {selectedCategory === category.id && (
                  <motion.div
                    className="absolute inset-0 bg-indigo-600 rounded-full -z-10"
                    layoutId="activeFilter"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid or Thumbnails */}
        {selectedCategory === 'podcast' ? (
          <div className="relative w-full overflow-hidden py-8 marquee-container">
            <div
              ref={podcastMarqueeRef}
              className="w-full overflow-hidden"
            >
              <div
                className="flex items-center marquee-content"
                style={{
                  gap: '32px',
                  minWidth: podcastMarqueeRef.current ? `${podcastMarqueeRef.current.offsetWidth * 2}px` : undefined,
                  width: 'max-content',
                  animation: `marquee ${podcastDuration}s linear infinite`,
                }}
              >
                {loopedPodcastVideos.map((vid, idx) => (
                  <div key={idx} className="w-[533px] h-[300px] rounded-3xl overflow-hidden bg-black shadow-lg border-2 border-white flex items-center justify-center video-container">
                    <OptimizedVideo
                      video={vid.src}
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
        ) : selectedCategory === 'thumbnail' ? (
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
                  animation: `marquee-right ${thumbnailsDuration}s linear infinite`,
                }}
              >
                {loopedThumbnails.map((img, idx) => (
                  <div key={idx} className="min-w-[400px] h-64 rounded-3xl overflow-hidden bg-white shadow-lg border-2 border-white flex items-center justify-center">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover rounded-3xl"
                      loading="lazy"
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
        ) : (
          <motion.div 
            className="flex flex-row gap-12 justify-center animate-scroll"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            <AnimatePresence mode="wait">
              {loopedItems.map((item, index) => (
                <motion.div
                  key={`${item.id}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    duration: 0.3,
                    delay: (index * 0.03) + 0.3,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  className="group"
                >
                  <div className="relative w-[300px] h-[533px] overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                    {/* Lazy Loaded Video */}
                    <OptimizedVideo video={item.video} thumbnailFrame={item.thumbnailFrame} title={item.title} />
                    {/* Overlay removed */}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
            />
            
            {/* Modal Content */}
            <motion.div
              className="relative max-w-4xl max-h-[90vh] mx-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
              
              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              
              {/* Image */}
              <img
                src={selectedImage.fullImage}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              
              {/* Title */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <h3 className="text-white text-lg font-semibold">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
