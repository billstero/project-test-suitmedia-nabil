import React, { useState, useEffect } from 'react';

export default function Banner({
  imageUrl = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80',
  title = 'Ideas',
  subtitle = 'Where all our great things begin',
}) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      className="relative w-full h-[460px] md:h-[520px] overflow-hidden mt-20"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 100% 78%, 0 100%)',
      }}
    >
      <div
        className="absolute inset-0 w-full h-[120%] bg-cover bg-center"
        style={{
          backgroundImage: `url(${imageUrl})`,
          transform: `translateY(${scrollY * 0.35}px)`,
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div
        className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4 pb-16"
        style={{
          transform: `translateY(${scrollY * 0.15}px)`,
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-3">{title}</h1>
        <p className="text-base md:text-lg text-gray-200">{subtitle}</p>
      </div>
    </section>
  );
}