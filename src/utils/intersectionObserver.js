// Shared intersection observer for better performance
class SharedIntersectionObserver {
  constructor() {
    this.observers = new Map();
    this.callbacks = new Map();
    this.defaultOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
  }

  observe(element, callback, options = {}) {
    const key = this.getElementKey(element);
    
    if (this.observers.has(key)) {
      return; // Already observing this element
    }

    const observerOptions = { ...this.defaultOptions, ...options };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const elementKey = this.getElementKey(entry.target);
          const callback = this.callbacks.get(elementKey);
          
          if (callback) {
            requestAnimationFrame(() => {
              callback(entry);
            });
            // Unobserve after first intersection
            observer.unobserve(entry.target);
            this.observers.delete(elementKey);
            this.callbacks.delete(elementKey);
          }
        }
      });
    }, observerOptions);

    observer.observe(element);
    this.observers.set(key, observer);
    this.callbacks.set(key, callback);
  }

  unobserve(element) {
    const key = this.getElementKey(element);
    const observer = this.observers.get(key);
    
    if (observer) {
      observer.unobserve(element);
      this.observers.delete(key);
      this.callbacks.delete(key);
    }
  }

  disconnect() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    this.callbacks.clear();
  }

  getElementKey(element) {
    // Create a unique key for the element
    return element.id || element.className || element.tagName + Math.random();
  }
}

// Create a singleton instance
const sharedObserver = new SharedIntersectionObserver();

export default sharedObserver; 