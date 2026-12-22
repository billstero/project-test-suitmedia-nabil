import React, { useState, useEffect } from 'react';

const NAV_ITEMS = ['Work', 'About', 'Services', 'Ideas', 'Careers', 'Contact'];

export default function Header({ activeMenu = 'Ideas' }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Track if user has scrolled past top
      setIsScrolled(currentScrollY > 50);

      // Hide header when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled
          ? 'bg-[#FF6600]/85 backdrop-blur-md shadow-md'
          : 'bg-[#FF6600]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-white font-bold text-2xl tracking-tight">
          suit<span className="font-light">media</span>
        </a>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => {
            const isActive = item === activeMenu;
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-white text-sm font-medium pb-1 transition-all border-b-2 ${
                  isActive
                    ? 'border-white'
                    : 'border-transparent hover:border-white/60'
                }`}
              >
                {item}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}