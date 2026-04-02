// Preload utility for better performance

// Preload critical images
export const preloadCriticalImages = () => {
  const criticalImages = [
    '/reidhoffman.jpg',
    '/grit by kleiner perkins.png',
    '/Hd in HD.png',
    '/south park commons.png',
    '/greylock .png'
  ];

  criticalImages.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
};

// Preload critical fonts
export const preloadFonts = () => {
  const fonts = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
  ];

  fonts.forEach(href => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    link.onload = () => link.rel = 'stylesheet';
    document.head.appendChild(link);
  });
};

// Preload critical CSS
export const preloadCriticalCSS = () => {
  const criticalCSS = [
    '/src/index.css'
  ];

  criticalCSS.forEach(href => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    document.head.appendChild(link);
  });
};

// Preload critical JavaScript
export const preloadCriticalJS = () => {
  const criticalJS = [
    '/src/main.jsx'
  ];

  criticalJS.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'script';
    link.href = src;
    document.head.appendChild(link);
  });
};

// Initialize all preloading
export const initializePreloading = () => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      preloadCriticalImages();
      preloadFonts();
      preloadCriticalCSS();
      preloadCriticalJS();
    });
  } else {
    preloadCriticalImages();
    preloadFonts();
    preloadCriticalCSS();
    preloadCriticalJS();
  }
};

// Lazy load non-critical images
export const lazyLoadImages = () => {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
};

// Optimize third-party scripts
export const optimizeThirdPartyScripts = () => {
  // Defer non-critical scripts
  const scripts = document.querySelectorAll('script[data-defer]');
  scripts.forEach(script => {
    script.defer = true;
    script.removeAttribute('data-defer');
  });
}; 