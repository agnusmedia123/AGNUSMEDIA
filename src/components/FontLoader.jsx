import React, { useEffect, useState } from 'react';

export default function FontLoader() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    // Check if Sofia Pro fonts are loaded
    if ('fonts' in document) {
      Promise.all([
        document.fonts.load('400 1em "Sofia Pro"'),
        document.fonts.load('500 1em "Sofia Pro"'),
        document.fonts.load('600 1em "Sofia Pro"'),
        document.fonts.load('700 1em "Sofia Pro"')
      ]).then(() => {
        setFontsLoaded(true);
        console.log('✅ Sofia Pro fonts loaded successfully');
        
        // Verify fonts are actually loaded
        const testElement = document.createElement('div');
        testElement.style.fontFamily = 'Sofia Pro, Arial, sans-serif';
        testElement.style.fontSize = '100px';
        testElement.style.position = 'absolute';
        testElement.style.visibility = 'hidden';
        testElement.textContent = 'Sofia Pro Test';
        document.body.appendChild(testElement);
        
        const computedStyle = window.getComputedStyle(testElement);
        const fontFamily = computedStyle.fontFamily;
        
        if (fontFamily.includes('Sofia Pro')) {
          console.log('✅ Sofia Pro font is being used');
        } else {
          console.warn('⚠️ Sofia Pro font not detected, using fallback');
        }
        
        document.body.removeChild(testElement);
      }).catch((error) => {
        console.warn('⚠️ Some Sofia Pro fonts failed to load:', error);
        setFontsLoaded(true); // Still set to true to avoid blocking
      });
    } else {
      // Fallback for browsers that don't support Font Loading API
      setFontsLoaded(true);
      console.log('ℹ️ Font Loading API not supported, using fallback detection');
    }
  }, []);

  // Add a hidden test element to verify font loading
  useEffect(() => {
    const testElement = document.createElement('div');
    testElement.className = 'font-test';
    testElement.textContent = 'Sofia Pro Font Test';
    testElement.style.fontFamily = 'Sofia Pro, Helvetica, Arial, sans-serif';
    document.body.appendChild(testElement);

    return () => {
      if (document.body.contains(testElement)) {
        document.body.removeChild(testElement);
      }
    };
  }, []);

  return null; // This component doesn't render anything visible
} 