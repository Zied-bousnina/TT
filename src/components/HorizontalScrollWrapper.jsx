import React, { useRef, useState, useEffect } from 'react';

const HorizontalScrollWrapper = ({ children }) => {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);

  useEffect(() => {
    const slider = containerRef.current;
    if (!slider) return;

    const handleMouseDown = (e) => {
      setIsDragging(true);
      setStartX(e.pageX - slider.offsetLeft);
      setScrollStart(slider.scrollLeft);
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = x - startX;
      slider.scrollLeft = scrollStart - walk;
    };

    const stopDrag = () => setIsDragging(false);

    slider.addEventListener('mousedown', handleMouseDown);
    slider.addEventListener('mousemove', handleMouseMove);
    slider.addEventListener('mouseleave', stopDrag);
    slider.addEventListener('mouseup', stopDrag);

    return () => {
      slider.removeEventListener('mousedown', handleMouseDown);
      slider.removeEventListener('mousemove', handleMouseMove);
      slider.removeEventListener('mouseleave', stopDrag);
      slider.removeEventListener('mouseup', stopDrag);
    };
  }, [isDragging, startX, scrollStart]);

  return (
    <div ref={containerRef} className={`select-none`}>
      {children}
    </div>
  );
};

export default HorizontalScrollWrapper;
