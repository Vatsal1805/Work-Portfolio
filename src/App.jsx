/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientTrustMarquee from './components/ClientTrustMarquee';
import About from './components/About';
import CategoryOverview from './components/CategoryOverview';
import FeaturedProjects from './components/FeaturedProjects';
import HowWeWork from './components/HowWeWork';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Custom scroll reveal triggers (scroll-experience)
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Unobserve once revealed to maintain high performance
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05, // trigger when 5% of element is visible
        rootMargin: '0px 0px -40px 0px' // offset slightly before entry
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div style={appStyles}>
      {/* Noise Overlay Grain */}
      <div className="noise-overlay" />
      
      <Navbar />
      <main style={mainContentStyles}>
        <Hero />
        <ClientTrustMarquee />
        <About />
        <CategoryOverview />
        <FeaturedProjects />
        <HowWeWork />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </div>
  );
}

/* Styles */
const appStyles = {
  backgroundColor: 'var(--color-bg)',
  minHeight: '100vh',
  width: '100%',
  position: 'relative',
  overflowX: 'hidden'
};

const mainContentStyles = {
  width: '100%',
  position: 'relative'
};

export default App;
