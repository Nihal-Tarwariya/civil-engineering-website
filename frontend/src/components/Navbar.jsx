import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HardHat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  // Handle scroll to change navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if we're on the Home page (where hero image is behind navbar)
  const isHomePage = location.pathname === '/';
  
  // Navbar styling logic
  const navBackground = scrolled ? 'bg-white shadow-md py-2' : (isHomePage ? 'bg-transparent py-4' : 'bg-white shadow-sm py-4');
  const textColor = (isHomePage && !scrolled && !isOpen) ? 'text-white' : 'text-gray-800';
  const logoColor = (isHomePage && !scrolled && !isOpen) ? 'text-white' : 'text-primary-600';
  const brandColor = (isHomePage && !scrolled && !isOpen) ? 'text-white' : 'text-gray-900';
  const activeBorder = (isHomePage && !scrolled && !isOpen) ? 'border-white' : 'border-primary-600';

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${navBackground}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <HardHat className={`h-8 w-8 transition-colors ${logoColor}`} />
              <span className={`font-bold text-xl transition-colors ${brandColor}`}>PC Civil Eng.</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`
                    ${isActive ? `border-b-2 ${activeBorder} font-semibold` : `border-b-2 border-transparent hover:opacity-80 transition-all font-medium`} 
                    ${textColor} py-1 transition-colors
                  `}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="bg-primary-600 text-white px-5 py-2 rounded-md hover:bg-primary-700 hover:-translate-y-0.5 transition-all shadow-md hover:shadow-lg font-medium"
            >
              Get a Quote
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${textColor} hover:opacity-80 focus:outline-none transition-colors`}
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    location.pathname === link.path 
                      ? 'bg-primary-50 text-primary-600' 
                      : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                  } transition-colors`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center mt-4 bg-primary-600 text-white px-4 py-3 rounded-md font-medium hover:bg-primary-700"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
