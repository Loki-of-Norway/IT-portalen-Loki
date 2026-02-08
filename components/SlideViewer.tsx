import React, { useState } from 'react';
import { ClayCard, ClayButton } from './ClayComponents';
import { SLIDES } from '../constants';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export const SlideViewer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.getElementById('slide-container')?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div id="slide-container" className={`relative w-full ${isFullscreen ? 'h-screen bg-[#F4F1FA] flex items-center justify-center p-4' : ''}`}>
      <ClayCard className={`w-full ${isFullscreen ? 'max-w-6xl h-[90vh]' : 'aspect-video'}`}>
        <div className="absolute top-4 right-4 z-20">
            <ClayButton variant="icon" onClick={toggleFullscreen} aria-label="Toggle Fullscreen" style={{ height: '40px', width: '40px' }}>
                <Maximize2 size={20} />
            </ClayButton>
        </div>
        
        {/* Slide Image */}
        <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden rounded-[24px]">
            <img 
                src={SLIDES[currentIndex].imageUrl} 
                alt={SLIDES[currentIndex].title}
                className="w-full h-full object-contain transition-opacity duration-300"
            />
            
            {/* Overlay Title for accessibility/clarity */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6 text-white opacity-0 hover:opacity-100 transition-opacity">
                <h3 className="text-xl font-bold font-nunito">{SLIDES[currentIndex].title}</h3>
            </div>
        </div>

        {/* Controls */}
        <div className="absolute inset-y-0 left-4 flex items-center z-20">
            <ClayButton variant="icon" onClick={prevSlide} aria-label="Previous Slide">
                <ChevronLeft size={24} />
            </ClayButton>
        </div>
        <div className="absolute inset-y-0 right-4 flex items-center z-20">
            <ClayButton variant="icon" onClick={nextSlide} aria-label="Next Slide">
                <ChevronRight size={24} />
            </ClayButton>
        </div>
        
        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
            {SLIDES.map((_, idx) => (
                <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-3 w-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[#7C3AED] w-8' : 'bg-gray-300 hover:bg-[#DB2777]'}`}
                    aria-label={`Go to slide ${idx + 1}`}
                />
            ))}
        </div>
      </ClayCard>
    </div>
  );
};