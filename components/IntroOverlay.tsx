import React, { useEffect, useState } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

const IntroOverlay: React.FC<IntroOverlayProps> = ({ onComplete }) => {
  const [shouldUnmount, setShouldUnmount] = useState(false);

  useEffect(() => {
    // Simply wait for the initial reveal, then lift the curtain
    const timer = setTimeout(() => {
      setShouldUnmount(true);
      setTimeout(onComplete, 1000); // Wait for transition to finish
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-transform duration-[1.2s] cubic-bezier(0.76, 0, 0.24, 1) ${shouldUnmount ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div className="overflow-hidden">
        <h1 className="text-white font-sans text-4xl md:text-6xl font-light tracking-widest animate-reveal">
          SOFYAN AHMED
        </h1>
      </div>
    </div>
  );
};

export default IntroOverlay;