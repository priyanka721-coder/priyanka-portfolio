import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device is touch-enabled / mobile
    const checkTouch = () => {
      const mobileCheck = 
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 || 
        window.innerWidth < 768;
      setIsMobile(mobileCheck);
    };

    checkTouch();
    window.addEventListener('resize', checkTouch);

    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseEnter = () => {
      setIsHidden(false);
    };

    // Listen to mousemove
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Dynamic Trail effect (smooth follow)
    let animationFrameId: number;
    const updateTrail = () => {
      setTrailPosition((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        // Ease calculation
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };
    updateTrail();

    // Hover effect over interactive items
    const handleInteractivesEnter = () => setIsHovered(true);
    const handleInteractivesLeave = () => setIsHovered(false);

    const addHoverListeners = () => {
      const targets = document.querySelectorAll(
        'button, a, [role="button"], input, textarea, select, .interactive-hover, [data-interactive]'
      );
      targets.forEach((el) => {
        el.addEventListener('mouseenter', handleInteractivesEnter);
        el.addEventListener('mouseleave', handleInteractivesLeave);
      });
    };

    // Run periodically to catch newly rendered components
    const interval = setInterval(addHoverListeners, 1000);
    addHoverListeners();

    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
      clearInterval(interval);
    };
  }, [position, isMobile]);

  if (isMobile || isHidden) return null;

  return (
    <>
      {/* High-Precision Core Dot - Mapped to Deep Velvet Espresso */}
      <div
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full btn-primary shadow-lg z-50 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: '8px',
          height: '8px',
        }}
      />

      {/* Lagging Ring Tracker - Mapped to soft honey almonds and cocoa */}
      <div
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-color)] z-50 transition-all duration-300 ease-out"
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
          width: isHovered ? '48px' : '24px',
          height: isHovered ? '48px' : '24px',
          borderColor: isHovered ? '#EAB308' : 'rgba(139, 92, 246, 0.6)',
          backgroundColor: isHovered ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
          boxShadow: isHovered ? '0 0 15px rgba(56, 189, 248, 0.15)' : 'none',
        }}
      />
    </>
  );
}
