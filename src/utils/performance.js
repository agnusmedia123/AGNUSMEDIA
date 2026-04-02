// Performance optimization utilities

// Debounce function for resize events
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function for scroll events
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Video optimization utilities
export const videoOptimizer = {
  // Preload video metadata only
  preloadMetadata: (videoElement) => {
    if (videoElement) {
      videoElement.preload = 'metadata';
    }
  },

  // Optimize video settings for performance
  optimizeVideo: (videoElement) => {
    if (videoElement) {
      videoElement.muted = true;
      videoElement.playsInline = true;
      videoElement.controls = false;
      videoElement.style.pointerEvents = 'none';
      videoElement.preload = 'none';
    }
  },

  // Pause videos when not in viewport
  pauseWhenHidden: (videoElement) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            videoElement.play().catch(() => {});
          } else {
            videoElement.pause();
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    
    if (videoElement) {
      observer.observe(videoElement);
    }
    
    return observer;
  }
};

// Animation performance utilities
export const animationOptimizer = {
  // Check if device can handle complex animations
  canHandleComplexAnimations: () => {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isLowEndDevice = navigator.hardwareConcurrency <= 4;
    const isSlowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
    
    return !isLowEndDevice && !isSlowConnection;
  },

  // Reduce animation complexity for low-end devices
  getOptimizedAnimationDuration: (baseDuration) => {
    if (!animationOptimizer.canHandleComplexAnimations()) {
      return baseDuration * 0.5; // Faster animations for better performance
    }
    return baseDuration;
  },

  // Disable animations for users who prefer reduced motion
  shouldReduceMotion: () => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
};

// Memory management utilities
export const memoryManager = {
  // Clean up video elements
  cleanupVideo: (videoElement) => {
    if (videoElement) {
      videoElement.pause();
      videoElement.src = '';
      videoElement.load();
    }
  },

  // Clean up multiple video elements
  cleanupVideos: (videoElements) => {
    videoElements.forEach(video => {
      if (video && video.tagName === 'VIDEO') {
        memoryManager.cleanupVideo(video);
      }
    });
  },

  // Force garbage collection (if available)
  forceGC: () => {
    if (window.gc) {
      window.gc();
    }
  }
};

// Intersection Observer utilities
export const intersectionObserver = {
  // Create optimized observer for videos
  createVideoObserver: (callback, options = {}) => {
  const defaultOptions = {
    threshold: 0.1,
      rootMargin: '50px',
      ...options
    };
    
    return new IntersectionObserver(callback, defaultOptions);
  },

  // Create observer for animations
  createAnimationObserver: (callback, options = {}) => {
    const defaultOptions = {
      threshold: 0.3,
      rootMargin: '-50px 0px',
    ...options
  };

    return new IntersectionObserver(callback, defaultOptions);
  }
};

// Performance monitoring
export const performanceMonitor = {
  // Monitor frame rate
  monitorFrameRate: (callback) => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const countFrames = () => {
      frameCount++;
    const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        callback(fps);
        frameCount = 0;
      lastTime = currentTime;
    }
      
      requestAnimationFrame(countFrames);
    };
    
    requestAnimationFrame(countFrames);
  },

  // Monitor memory usage
  getMemoryUsage: () => {
    if (performance.memory) {
      return {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      };
    }
    return null;
  }
};

// Device detection
export const deviceDetector = {
  isMobile: () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  },
  
  isLowEndMobile: () => {
    const isMobile = deviceDetector.isMobile();
    const hasLowMemory = navigator.deviceMemory && navigator.deviceMemory < 4;
    const hasLowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    return isMobile && (hasLowMemory || hasLowCores);
  },
  
  isDesktop: () => {
    return !deviceDetector.isMobile();
  }
};

// Export default configuration
export const performanceConfig = {
  // Video settings
  video: {
    preload: 'none',
    muted: true,
    playsInline: true,
    controls: false,
    autoplay: false
  },
  
  // Animation settings
  animation: {
    duration: deviceDetector.isLowEndMobile() ? 0.3 : 0.6,
    easing: [0.25, 0.46, 0.45, 0.94],
    reduceMotion: animationOptimizer.shouldReduceMotion()
  },
  
  // Marquee settings
  marquee: {
    duration: deviceDetector.isLowEndMobile() ? 15 : 30,
    gap: 32
  }
};

export default {
  debounce,
  throttle,
  videoOptimizer,
  animationOptimizer,
  memoryManager,
  intersectionObserver,
  performanceMonitor,
  deviceDetector,
  performanceConfig
}; 