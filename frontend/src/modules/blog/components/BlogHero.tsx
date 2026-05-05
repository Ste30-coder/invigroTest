import React from 'react';

export function BlogHero() {
  return (
    <div className="bg-primary text-white py-20 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10 text-center">
        <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">
          Home <span className="mx-2">&gt;</span> Blog
        </p>
        <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
          Wellness <span className="font-lobster text-6xl md:text-7xl font-normal text-white">Journal</span>
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium">
          Pet care tips, nutrition guides, and wellness stories for cats and dogs.
        </p>
      </div>
    </div>
  );
}
