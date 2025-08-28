import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const naviagte = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location]);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
  ];

  return (
    <>
      <nav className={`fixed w-full ${isMenuOpen ? 'z-0' : 'z-50'}  transition-all duration-500 ${isScrolled ? 'bg-black/30 backdrop-blur-2xl py-3 shadow-xl border-b border-gray-800/50' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent transition-all duration-500 hover:scale-105"
          >
            <span className="flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full mr-2 animate-pulse"></div>
              DigitalApex
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-full transition-all duration-300 group ${location.pathname === item.path ? 'text-white' : 'text-gray-300 hover:text-white'}`}
              >
                <span className="relative z-10">{item.label}</span>
                {location.pathname === item.path ? (
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-full border border-orange-500/30"></span>
                ) : (
                  <>
                    <span className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-pink-500 transition-all duration-300 group-hover:w-4/5 group-hover:left-1/10"></span>
                  </>
                )}
              </Link>
            ))}
            <button onClick={() => naviagte('/contact')} className="ml-4 px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium rounded-full hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/30 cursor-pointer">
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="relative w-10 h-10 flex flex-col items-center justify-center group focus:outline-none"
              aria-label="Toggle menu"
            >
              <span className={`block absolute h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'}`}></span>
              <span className={`block absolute h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block absolute h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Full Height */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible delay-300'}`}>
        {/* Animated Background Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-black/95 via-gray-900/98 to-black/95 backdrop-blur-xl"
          onClick={closeMenu}
        >
          {/* Animated particles */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 12 + 3}px`,
                height: `${Math.random() * 12 + 3}px`,
                background: i % 3 === 0
                  ? 'rgba(255, 140, 0, 0.4)'
                  : i % 3 === 1
                    ? 'rgba(236, 72, 153, 0.4)'
                    : 'rgba(139, 92, 246, 0.4)',
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${Math.random() * 10 + 15}s`
              }}
            />
          ))}
        </div>

        {/* Menu Content */}
        <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-gradient-to-b from-gray-900/95 to-black/95 backdrop-blur-2xl transform transition-transform duration-500 ease-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} relative`}>
          {/* Close (X) button */}
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="absolute top-4 right-4 p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/60 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <div className="flex flex-col h-full pt-12 px-8 pb-10 overflow-y-auto">
            {/* Logo in menu */}
            <div className="mb-12 px-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                DigitalApex
              </div>
              <p className="text-gray-400 text-sm mt-2">Digital Excellence Unleashed</p>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-xl py-4 px-6 rounded-xl transition-all duration-300 flex items-center group ${location.pathname === item.path ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-white border-l-4 border-orange-500' : 'text-gray-300 hover:text-white hover:bg-gray-800/50'}`}
                  onClick={closeMenu}
                >
                  <span className={`w-2 h-2 rounded-full mr-4 ${location.pathname === item.path ? 'bg-orange-500' : 'bg-gray-600 group-hover:bg-orange-500'}`}></span>
                  {item.label}
                  {location.pathname === item.path && (
                    <span className="ml-auto text-orange-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* Contact/Social Section */}
            <div className="pt-10 border-t border-gray-800/50">
              <p className="text-gray-400 text-sm mb-4 uppercase tracking-wider">Connect with us</p>
              <div className="flex space-x-4 mb-6">
                {[
                  {
                    icon: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z',
                    color: 'hover:text-blue-600'
                  },
                  {
                    icon: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84',
                    color: 'hover:text-blue-400'
                  },
                  {
                    icon: 'M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z',
                    color: 'hover:text-pink-500'
                  },
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`text-gray-400 ${social.color} transition-all duration-300 transform hover:scale-110 p-2 bg-gray-800/50 rounded-lg`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d={social.icon} clipRule="evenodd" />
                    </svg>
                  </a>
                ))}
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-orange-500/20">
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;