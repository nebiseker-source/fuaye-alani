import React, { useEffect, useState } from 'react';
import './Spotlight.css';

const Spotlight: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="spotlight-overlay"
      style={{
        background: `radial-gradient(circle 400px at ${position.x}px ${position.y}px, rgba(255, 215, 0, 0.03), transparent 80%)`
      }}
    />
  );
};

export default Spotlight;
