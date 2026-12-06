import React, { useState } from 'react';

interface BeforeAfterSliderProps {
  originalImage: string;
  processedImage: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  originalImage,
  processedImage
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <div 
      className="relative w-full h-96 sm:h-[450px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-zinc-200 shadow-inner bg-zinc-950"
      onMouseMove={handleMouseMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* Checkerboard background for transparency simulation */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#18181b_25%,transparent_25%),linear-gradient(-45deg,#18181b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#18181b_75%),linear-gradient(-45deg,transparent_75%,#18181b_75%)] bg-[size:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px]" />

      {/* Processed Image (Background Removed) */}
      <img
        src={processedImage}
        alt="Processed"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
      />

      {/* Original Image clipped */}
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={originalImage}
          alt="Original"
          className="absolute inset-0 w-full h-full object-contain max-w-none"
          style={{ width: '100%', height: '100%' }}
        />
        <div className="absolute top-4 left-4 bg-zinc-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-md font-medium">
          Original
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-indigo-600/90 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-md font-medium">
        Background Removed
      </div>

      {/* Slider divider line */}
      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-zinc-800 font-bold text-xs">
          ↔
        </div>
      </div>
    </div>
  );
};
