import React, { useState, useEffect, useRef } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  sensitivity?: number;
}

const Magnet: React.FC<MagnetProps> = ({ children, padding = 100, sensitivity = 0.3 }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;

      if (Math.abs(distanceX) < padding && Math.abs(distanceY) < padding) {
        setPosition({ x: distanceX * sensitivity, y: distanceY * sensitivity });
      } else {
        setPosition((prev) => (prev.x === 0 && prev.y === 0 ? prev : { x: 0, y: 0 }));
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [padding, sensitivity]);

  return (
    <div 
      ref={ref} 
      className="inline-block"
      style={{ 
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`, 
        transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)' 
      }}
    >
      {children}
    </div>
  );
};

export default React.memo(Magnet);
