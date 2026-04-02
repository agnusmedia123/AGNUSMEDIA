export function createPageUrl(pageName) {
  return `/${pageName.toLowerCase()}`;
}

// Android detection and optimization utilities
export const isAndroid = () => {
  return /Android/i.test(navigator.userAgent);
};

export const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export const optimizeForAndroid = () => {
  if (isAndroid()) {
    // Force immediate animation start
    const scrollElements = document.querySelectorAll('.animate-scroll, .animate-scroll-right');
    scrollElements.forEach(el => {
      el.style.animationDelay = '0s';
      el.style.animationPlayState = 'running';
      el.style.animationDuration = '3s';
    });

    // Force video autoplay
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      video.muted = true;
      video.play().catch(() => {
        // Silent fallback
      });
    });

    // Force hardware acceleration
    const animatedElements = document.querySelectorAll('.animate-scroll, .animate-scroll-right, video');
    animatedElements.forEach(el => {
      el.style.transform = 'translateZ(0)';
      el.style.webkitTransform = 'translateZ(0)';
      el.style.backfaceVisibility = 'hidden';
      el.style.webkitBackfaceVisibility = 'hidden';
    });
  }
};

export const ensureContinuousAnimation = () => {
  // Remove any potential delays from intersection observers
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const scrollElements = entry.target.querySelectorAll('.animate-scroll, .animate-scroll-right');
        scrollElements.forEach(el => {
          el.style.animationDelay = '0s';
          el.style.animationPlayState = 'running';
        });
      }
    });
  }, { threshold: 0.1 });

  const sections = document.querySelectorAll('.animate-on-scroll');
  sections.forEach(section => observer.observe(section));

  return observer;
}; 