import React, { useEffect, useState } from 'react';
import { FiMail, FiArchive } from 'react-icons/fi';

const ConversationItem = ({
  msg,
  activeSwipeId,
  setActiveSwipeId,
  onClickItem,
  isSelected, // 👈 nouvelle prop
}) => {
  const [offsetX, setOffsetX] = useState(0);
  const [startX, setStartX] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (activeSwipeId !== msg.id && offsetX !== 0) {
      setOffsetX(0);
    }
  }, [activeSwipeId, msg.id, offsetX]);

  const startDrag = (x) => {
    setStartX(x);
    setIsDragging(true);
    if (activeSwipeId !== msg.id) {
      setActiveSwipeId(msg.id);
    }
  };

  const moveDrag = (x) => {
    if (!isDragging || startX === null) return;
    const deltaX = x - startX;
    const newOffset = Math.min(0, Math.max(-160, offsetX + deltaX));
    setOffsetX(newOffset);
    setStartX(x);
  };

  const endDrag = () => {
    const final = offsetX <= -80 ? -160 : 0;
    setOffsetX(final);
    if (final === 0) {
      setActiveSwipeId(null);
    }
    setStartX(null);
    setIsDragging(false);
  };

  return (
    <div className="relative overflow-hidden bg-black rounded-md">
      {/* Actions */}
      <div
        className="absolute top-0 right-0 h-[99%] w-40 flex z-0"
        style={{
          opacity: offsetX === 0 ? 0 : 1,
          pointerEvents: offsetX === 0 ? 'none' : 'auto',
          transition: 'opacity 0.2s ease-out',
        }}
      >
        <button className="w-20 bg-gray-700 text-white flex flex-col items-center justify-center text-xs">
          <FiMail className="w-5 h-5 mb-1" />
          Non lu
        </button>
        <button className="w-20 bg-gray-800 text-white flex flex-col items-center justify-center text-xs">
          <FiArchive className="w-5 h-5 mb-1" />
          Archiver
        </button>
      </div>

      {/* Swipeable content */}
      <div
        className={`flex items-start gap-3 py-3 px-6 z-10 relative min-h-20 select-none cursor-pointer ${
          isSelected ? 'bg-grey85' : 'bg-black'
        }`}
        style={{
          transform: `translateX(${offsetX}px)`,
          transition: isDragging ? 'none' : 'transform 0.2s ease-out',
        }}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => isDragging && moveDrag(e.clientX)}
        onMouseUp={endDrag}
        onMouseLeave={() => isDragging && endDrag()}
        onClick={onClickItem}
      >
        <img
          src={msg.avatar}
          className="w-10 h-10 rounded-full bg-gray-400 shrink-0"
          alt={msg.name}
        />
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-[1rem] font-[600]">{msg.name}</span>
              {msg.unreadCount > 0 && (
                <div className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 min-w-[1.25rem] text-center">
                  {msg.unreadCount}
                </div>
              )}
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">
              {msg.lastMessage.date}
            </span>
          </div>
          <p className="text-xs text-gray-300 mt-1 line-clamp-2 mr-4">
            {msg.lastMessage.content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConversationItem;
