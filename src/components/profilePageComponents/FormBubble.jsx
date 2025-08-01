// components/FormBubble.js
import React from 'react';

const FormBubble = ({ text, fromUser }) => {
  const isImageArray =
    Array.isArray(text) && text.every((file) => file instanceof File);
  const isSingleImage = isImageArray && text.length === 1;
  const isMultiImage = isImageArray && text.length > 1;

  const bubbleClasses = isImageArray
    ? 'max-w-[80%]'
    : `max-w-[80%] px-4 py-3 rounded-2xl text-[#FFF] text-[1rem] font-inter font-normal leading-normal ${
        fromUser ? 'bg-black rounded-br-sm' : 'bg-[#444444] rounded-bl-sm'
      }`;

  return (
    <div
      className={`w-full flex ${fromUser ? 'justify-end' : 'justify-start'} mb-2`}
    >
      <div className={bubbleClasses}>
        {isSingleImage && (
          <img
            src={URL.createObjectURL(text[0])}
            alt="uploaded"
            className="w-[8.5rem] h-[8.5rem] object-cover rounded-xl"
          />
        )}
        {isMultiImage && (
          <div className="grid grid-cols-2 gap-2">
            {text.map((file, idx) => (
              <img
                key={idx}
                src={URL.createObjectURL(file)}
                alt={`upload-${idx}`}
                className="w-[8.5rem] h-[8.5rem] object-cover rounded-lg"
              />
            ))}
          </div>
        )}
        {!isImageArray && <span>{text}</span>}
      </div>
    </div>
  );
};

export default FormBubble;
