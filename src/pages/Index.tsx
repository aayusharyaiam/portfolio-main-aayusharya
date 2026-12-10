import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Highlights } from '@/components/Highlights';
import { Contact } from '@/components/Contact';
import { Github, Linkedin, Code, Heart, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Index = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <div className="min-h-screen bg-paper overflow-x-hidden w-full flex flex-col" style={{ backgroundImage: 'radial-gradient(#e5e0d8 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      <Navigation />
      
      <main>
        <div id="home">
          <Hero />
        </div>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Highlights />
        <Contact />
      </main>
      
      {/* Hand-Drawn Footer */}
      <footer className="border-t-[3px] border-pencil py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="font-kalam text-xl font-bold text-pencil mb-2 wavy-underline">Aayush Arya</h3>
              <p className="font-hand text-pencil/60 mt-3">
                Full Stack Developer building interactive & scalable web experiences.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-kalam text-lg font-bold text-pencil mb-3 wavy-underline">Quick Links</h3>
              <div className="space-y-1 mt-3">
                {['Home', 'About', 'Projects', 'Skills', 'Experience', 'Contact'].map((link) => (
                  <button
                    key={link}
                    onClick={() => {
                      const el = document.getElementById(link.toLowerCase());
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block font-hand text-pencil/60 hover:text-marker-red hover:line-through transition-all duration-100 cursor-pointer"
                  >
                    → {link}
                  </button>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-kalam text-lg font-bold text-pencil mb-3 wavy-underline">Connect</h3>
              <div className="flex gap-3 mt-3">
                <a href="https://github.com/aayusharyaiam" target="_blank" rel="noopener noreferrer" className="social-link-sketchy" aria-label="GitHub">
                  <Github className="h-5 w-5" strokeWidth={2.5} />
                </a>
                <a href="https://www.linkedin.com/in/aayusharyaiam" target="_blank" rel="noopener noreferrer" className="social-link-sketchy" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" strokeWidth={2.5} />
                </a>
                <a href="https://leetcode.com/u/aayusharya_i_am/" target="_blank" rel="noopener noreferrer" className="social-link-sketchy" aria-label="LeetCode">
                  <Code className="h-5 w-5" strokeWidth={2.5} />
                </a>
              </div>
            </div>
          </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <a href="https://ko-fi.com/M7W22C5JNI" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Ko--fi-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white" alt="Support me on Ko-fi" className="h-9 w-auto" />
                </a>
                <a href="https://buymeacoffee.com/aayusharyaiam" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee" className="h-9 w-auto" />
                </a>
                <a href="https://github.com/sponsors/aayusharyaiam" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Sponsor-24292F?style=for-the-badge&logo=githubsponsors&logoColor=EA4AAA" alt="Sponsor on GitHub" className="h-9 w-auto" />
                </a>
              </div>

          {/* Bottom Bar */}
          <div className="border-t-2 border-dashed border-pencil/20 pt-6 text-center">
            <p className="font-hand text-pencil/50 flex items-center justify-center gap-1">
              © 2025 Aayush Arya. Made with <Heart className="h-4 w-4 text-marker-red fill-marker-red inline" /> and lots of ☕
            </p>
            <p className="font-hand text-xs text-pencil/30 mt-1">
              Designed with wobbly borders and handwritten fonts ✏️
            </p>
          </div>
        </div>
      </footer>
      {/* Back to Top */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-3 bg-marker-red text-white border-[3px] border-pencil shadow-[4px_4px_0px_0px_#2d2d2d] hover:shadow-[2px_2px_0px_0px_#2d2d2d] hover:-translate-y-1 transition-all"
            style={{ borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px' }}
            aria-label="Back to top"
          >
            <ArrowUp className="w-6 h-6" strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
