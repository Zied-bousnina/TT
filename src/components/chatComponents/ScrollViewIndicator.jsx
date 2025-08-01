import { useRef, useEffect } from 'react';
import dayjs from 'dayjs';
import isToday from 'dayjs/plugin/isToday';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import weekday from 'dayjs/plugin/weekday';
import isoWeek from 'dayjs/plugin/isoWeek';

dayjs.extend(isToday);
dayjs.extend(isSameOrAfter);
dayjs.extend(weekday);
dayjs.extend(isoWeek);

const getFormattedDate = (date) => {
  const msgDate = dayjs(date);
  if (msgDate.isToday()) {
    return msgDate.format('HH:mm');
  } else if (msgDate.isSame(dayjs(), 'week')) {
    return msgDate.format('ddd'); // lun, mar, mer...
  } else {
    return msgDate.format('DD/MM/YYYY');
  }
};

const MyMessage = ({ text, images }) => (
  <div className="self-end bg-black text-white text-[1rem] max-w-[70%] px-3 py-2 rounded-xl rounded-br-none">
    {text && <p className="whitespace-pre-wrap">{text}</p>}
    {images && images.length > 0 && (
      <div className="flex flex-wrap gap-2 mt-2">
        {images.map((imgUrl, i) => (
          <img
            key={i}
            src={imgUrl}
            alt={`my-msg-img-${i}`}
            className="w-32 h-32 object-cover rounded-lg"
          />
        ))}
      </div>
    )}
  </div>
);

const HisMessage = ({ text, images }) => (
  <div className="self-start bg-[#444444] text-white text-[1rem] max-w-[70%] px-3 py-2 rounded-xl rounded-bl-none">
    {text && <p className="whitespace-pre-wrap">{text}</p>}
    {images && images.length > 0 && (
      <div className="flex flex-wrap gap-2 mt-2">
        {images.map((imgUrl, i) => (
          <img
            key={i}
            src={imgUrl}
            alt={`his-msg-img-${i}`}
            className="w-32 h-32 object-cover rounded-lg"
          />
        ))}
      </div>
    )}
  </div>
);

const ScrollViewIndicator = ({ bottomHeight, messages, setMessages }) => {
  console.log("aaaaaaaaaaaaaaaaaaaaaaaaaa", messages)
  
  const scrollRef = useRef(null);

  const handleScrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    handleScrollToBottom();
  }, [messages.length]);

  useEffect(() => {
    if (messages.length) {
      handleScrollToBottom();
    }
  }, [bottomHeight]);

  return (
    <div
      ref={scrollRef}
      className="w-full overflow-y-auto flex flex-col gap-2 py-3 scrollbar-hide"
      style={{ height: `calc(100vh - ${bottomHeight}px)` }}
    >
      {messages.map((msg, index) =>
        msg.from === 'me' ? (
          <MyMessage key={index} text={msg.text} images={msg.images} />
        ) : (
          <HisMessage key={index} text={msg.text} images={msg.images} />
        )
      )}
    </div>
  );
};

export default ScrollViewIndicator;
