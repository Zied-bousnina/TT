import React, { useEffect, useRef, useState } from 'react';

const getColumnCount = (width) => {
  if (width >= 1640) return 5;
  if (width >= 1440) return 4;
  if (width >= 1128) return 4;
  if (width >= 950) return 3;
  if (width >= 744) return 2;
  return 1;
};

const ResponsiveGridView = ({ items = [], type = 'default', renderItem }) => {
  console.log('type type : ', type);

  const containerRef = useRef(null);
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    const updateColumnCount = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setColumns(getColumnCount(width));
      }
    };

    updateColumnCount();

    const observer = new ResizeObserver(updateColumnCount);
    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const getAspectClass = () => {
    if (type === 'tattoo' || type === 'flash') {
      return 'aspect-square';
    }
    return 'aspect-[307.2/384]'; // artistes
  };

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {items.map((item, index) => (
          <div key={index} className={`w-full ${getAspectClass()}`}>
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResponsiveGridView;
