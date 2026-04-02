import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./src/utils/index.js";
import { Menu, X, Waves } from "lucide-react";
import { Button } from "./src/components/ui/button";
import { motion } from "framer-motion";
import logo from "./src/logo.png";
import Footer from "./src/components/Footer";
import ElementInspector from "./src/components/ElementInspector";


export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  // Handle scroll effects with throttling for better performance
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const windowHeight = window.innerHeight;
          const documentHeight = document.documentElement.scrollHeight;
          const maxScroll = documentHeight - windowHeight;
          
          // Calculate scroll progress (0-100%)
          const progress = maxScroll > 0 ? (currentScrollY / maxScroll) * 100 : 0;
          setScrollProgress(progress);
          
          // Check if scrolled past threshold
          setIsScrolled(currentScrollY > 50);
          
          // Hide/show header based on scroll direction
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsHeaderVisible(false); // Hide header when scrolling down
          } else {
            setIsHeaderVisible(true); // Show header when scrolling up
          }
          
          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);



  // Fade-in observer effect
  useEffect(() => {
    if (isLoading) return;

    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all elements with fade-in-observer class
    const elements = document.querySelectorAll('.fade-in-observer');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, [isLoading]);

  const navLinks = [
    { title: "Home", url: createPageUrl("Home") },
    { title: "Services", url: "/services" },
    { title: "Portfolio", url: "/portfolio" },
    { title: "Case Studies", url: "/case-studies" },
    { title: "Resources", url: "/resources" },
  ];

  return (
    <>
      <style>
        {`
          :root {
            --background: #0D0F1C;
            --foreground: #F8FAFC;
            --card: #161A2C;
            --card-foreground: #F8FAFC;
            --popover: #0D0F1C;
            --popover-foreground: #F8FAFC;
            --primary: #F8FAFC;
            --primary-foreground: #161A2C;
            --secondary: #1A2332;
            --secondary-foreground: #F8FAFC;
            --muted: #1A2332;
            --muted-foreground: #94A3B8;
            --accent: #1A2332;
            --accent-foreground: #F8FAFC;
            --destructive: #7F1D1D;
            --destructive-foreground: #F8FAFC;
            --border: #1A2332;
            --input: #1A2332;
            --ring: #22D3EE;
            --radius: 0.75rem;

            --agnus-teal: #00B4FF;
            --agnus-teal-light: #7DD3FA;
            --agnus-teal-dark: #1A35FF;
            --agnus-cyan: #0080FF;
            --agnus-blue: #1A35FF;
          }
          
          body {
              background-color: var(--background);
              color: var(--foreground);
              font-family: 'Sofia Pro', 'Helvetica', 'Helvetica Neue', Arial, sans-serif;
              scroll-behavior: smooth;
          }

          .nalu-heading-gradient {
              background: linear-gradient(90deg, var(--agnus-teal) 0%, var(--agnus-cyan) 50%, var(--agnus-blue) 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
          }

          .nalu-button-gradient {
              background: linear-gradient(90deg, var(--agnus-teal-dark) 0%, var(--agnus-teal) 100%);
              transition: all 0.3s ease;
              color: white;
          }

          .nalu-button-gradient:hover {
              box-shadow: 0 0 20px rgba(0, 180, 255, 0.4);
              transform: translateY(-2px);
          }
          
          .world-map-bg {
              background-image: url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/world-map-dark.svg');
              background-repeat: no-repeat;
              background-position: center;
              background-size: contain;
          }

          /* Header scroll animations */
          .header-scrolled {
              background: linear-gradient(135deg, rgba(13, 15, 28, 0.98) 0%, rgba(26, 35, 50, 0.95) 50%, rgba(13, 15, 28, 0.98) 100%) !important;
              backdrop-filter: blur(25px) saturate(180%) !important;
              border-bottom: 1px solid rgba(0, 180, 255, 0.2) !important;
              box-shadow:
                  0 8px 32px rgba(0, 0, 0, 0.4),
                  0 0 0 1px rgba(0, 180, 255, 0.1),
                  inset 0 1px 0 rgba(0, 180, 255, 0.1) !important;
          }

          .header-hidden {
              transform: translateY(-100%) !important;
          }

          .header-visible {
              transform: translateY(0) !important;
          }

          /* Smooth transitions */
          .header-transition {
              transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
              will-change: transform, background, backdrop-filter, box-shadow;
          }

          /* Logo animation */
          .logo-scale {
              transition: transform 0.3s ease;
          }

          .logo-scale:hover {
              transform: scale(1.05);
          }

          /* Nav link hover effects */
          .nav-link {
              position: relative;
              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
              will-change: color, text-shadow;
          }

          .nav-link::after {
              content: '';
              position: absolute;
              bottom: -4px;
              left: 0;
              width: 0;
              height: 2px;
              background: linear-gradient(90deg, var(--nalu-purple), var(--nalu-cyan));
              transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
              border-radius: 1px;
          }

          .nav-link:hover::after {
              width: 100%;
          }

          /* Button hover animation */
          .contact-btn {
              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
              position: relative;
              overflow: hidden;
              will-change: transform, box-shadow, background;
          }

          .contact-btn::before {
              content: '';
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
              transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .contact-btn:hover::before {
              left: 100%;
          }

          .contact-btn:hover {
              transform: translateY(-2px);
              box-shadow: 0 8px 25px rgba(96, 165, 250, 0.3);
          }

          .logo-highlight {
            filter: drop-shadow(0 0 12px #60A5FA) drop-shadow(0 0 24px #A78BFA44);
            transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), filter 0.3s cubic-bezier(0.4,0,0.2,1);
            border-radius: 12px;
            box-shadow: 0 2px 16px 0 rgba(34,211,238,0.12), 0 1.5px 8px 0 rgba(167,139,250,0.10);
          }
          .logo-highlight:hover {
            transform: scale(1.08) rotate(-2deg);
            filter: drop-shadow(0 0 24px #60A5FA) drop-shadow(0 0 48px #A78BFA99);
            box-shadow: 0 4px 32px 0 rgba(34,211,238,0.18), 0 3px 16px 0 rgba(167,139,250,0.18);
          }

          /* Premium scroll effects */
          .header-premium {
              background: linear-gradient(135deg, 
                  rgba(13, 15, 28, 0.98) 0%, 
                  rgba(22, 26, 44, 0.95) 25%, 
                  rgba(30, 41, 59, 0.92) 50%, 
                  rgba(22, 26, 44, 0.95) 75%, 
                  rgba(13, 15, 28, 0.98) 100%);
              backdrop-filter: blur(25px) saturate(180%) contrast(1.1);
              border-bottom: 1px solid rgba(255, 255, 255, 0.15);
              box-shadow: 
                  0 8px 32px rgba(0, 0, 0, 0.4),
                  0 0 0 1px rgba(255, 255, 255, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1),
                  0 0 20px rgba(96, 165, 250, 0.1);
          }

          /* Enhanced text glow for scrolled state */
          .text-glow {
              text-shadow: 0 0 20px rgba(96, 165, 250, 0.5), 0 0 40px rgba(167, 139, 250, 0.3);
          }

          /* Premium button styles */
          .premium-button {
              background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
              border: 1px solid rgba(255, 255, 255, 0.3);
              box-shadow: 
                  0 4px 20px rgba(96, 165, 250, 0.2), 
                  inset 0 1px 0 rgba(255, 255, 255, 0.1),
                  0 0 0 1px rgba(255, 255, 255, 0.05);
              backdrop-filter: blur(10px);
          }

          /* Scroll progress bar */
          .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: linear-gradient(90deg, #A78BFA, #60A5FA, #22D3EE);
            transform-origin: left;
            z-index: 9999;
          }

          /* Fade-in observer animations */
          .fade-in-observer {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .fade-in-observer.visible {
            opacity: 1;
            transform: translateY(0);
          }
        `}
      </style>
      
      <div className="min-h-screen bg-[var(--background)]">

        
        {/* Scroll Progress Bar */}
        <motion.div
          className="scroll-progress"
          style={{ scaleX: scrollProgress / 100 }}
          transition={{ duration: 0.1 }}
        />
        
        {/* Navigation */}
        <motion.header 
          className={`fixed top-0 w-full z-50 header-transition ${
            isScrolled ? 'header-scrolled' : 'bg-black/30 backdrop-blur-lg border-b border-white/10'
          } ${isHeaderVisible ? 'header-visible' : 'header-hidden'}`}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            background: isScrolled 
              ? 'linear-gradient(135deg, rgba(13, 15, 28, 0.98) 0%, rgba(22, 26, 44, 0.95) 50%, rgba(13, 15, 28, 0.98) 100%)'
              : 'rgba(0, 0, 0, 0.3)',
            backdropFilter: isScrolled ? 'blur(25px) saturate(180%)' : 'blur(15px)',
            borderBottom: isScrolled 
              ? '1px solid rgba(255, 255, 255, 0.15)' 
              : '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: isScrolled 
              ? '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              : '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20 relative">
              {/* Logo */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Link to={createPageUrl("Home")} className="flex items-center gap-3">
                  <motion.div 
                    className="relative"
                    animate={{ 
                      scale: isScrolled ? 0.9 : 1
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <motion.span 
                      className="inline-flex items-center justify-center"
                      style={{
                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
                      }}
                    >

                      <img src={logo} alt="Agnus Media Logo" className="w-40 h-14 object-contain" />
                    </motion.span>
                  </motion.div>
                </Link>
              </motion.div>

              {/* Centered Navigation */}
              <nav className="hidden md:flex items-center space-x-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.title}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    {link.title === "Home" || link.title === "Services" || link.title === "Portfolio" || link.title === "Case Studies" || link.title === "Resources" ? (
                      <Link 
                        to={link.url} 
                        className="text-gray-300 hover:text-white font-medium nav-link relative group"
                        style={{
                          textShadow: isScrolled ? '0 0 10px rgba(255, 255, 255, 0.3)' : 'none'
                        }}
                      >
                        <span className="relative z-10">{link.title}</span>
                        <motion.div
                          className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                          initial={{ width: 0 }}
                          whileHover={{ width: '100%' }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                    ) : (
                      <a 
                        href={link.url} 
                        className="text-gray-300 hover:text-white font-medium nav-link relative group"
                        style={{
                          textShadow: isScrolled ? '0 0 10px rgba(255, 255, 255, 0.3)' : 'none'
                        }}
                      >
                        <span className="relative z-10">{link.title}</span>
                        <motion.div
                          className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                          initial={{ width: 0 }}
                          whileHover={{ width: '100%' }}
                          transition={{ duration: 0.3 }}
                        />
                      </a>
                    )}
                  </motion.div>
                ))}
              </nav>

              {/* Contact Button */}
              <motion.div 
                className="hidden md:flex items-center"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="outline" 
                    className="rounded-full border-white/50 text-white hover:bg-white/10 hover:text-white contact-btn relative overflow-hidden"
                    style={{
                      background: isScrolled 
                        ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)'
                        : 'transparent',
                      borderColor: isScrolled ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.5)',
                      boxShadow: isScrolled 
                        ? '0 4px 20px rgba(96, 165, 250, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                        : 'none'
                    }}
                    onClick={() => window.open('https://calendly.com/agnusmedia/introduction-call', '_blank')}
                  >
                    <span className="relative z-10">BOOK A CALL</span>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Mobile menu button */}
              <motion.button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-white relative overflow-hidden"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  background: isScrolled ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  backdropFilter: isScrolled ? 'blur(10px)' : 'none'
                }}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </motion.header>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className={`md:hidden fixed top-20 left-0 w-full z-40 border-b border-white/10 header-transition ${
            isScrolled ? 'bg-[var(--background)]/95 backdrop-blur-lg' : 'bg-[var(--background)]'
          }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col space-y-4">
                {navLinks.map(link => (
                    link.title === "Home" || link.title === "Services" || link.title === "Portfolio" || link.title === "Case Studies" || link.title === "Resources" ? (
                      <Link key={link.title} to={link.url} onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white font-medium text-lg nav-link">
                        {link.title}
                      </Link>
                    ) : (
                      <a key={link.title} href={link.url} onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white font-medium text-lg nav-link">
                        {link.title}
                    </a>
                    )
                ))}
                <Button 
                  variant="outline" 
                  className="rounded-full border-white/50 text-white hover:bg-white/10 hover:text-white w-full mt-4 contact-btn"
                  onClick={() => window.open('https://calendly.com/agnusmedia/introduction-call', '_blank')}
                >
                    BOOK A CALL
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="pt-20">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Element Inspector Tool */}
        {/* <ElementInspector /> */}
      </div>
    </>
  );
}