import React, { useState, useRef, useEffect } from 'react';

import bgLogo from '../assets/icons/bg_logo_icon.svg';
import addImageIcon from '../assets/icons/add_image_icon.svg';
import sendMessageIcon from '../assets/icons/send_message_icon.svg';
import backArrowIcon from '../assets/icons/back_arrow_icon.svg';

const MyMessage = ({ text }) => (
  <div className="self-end bg-black text-white text-[1rem] max-w-[70%] px-3 py-2 rounded-xl rounded-br-none">
    {text}
  </div>
);

const HisMessage = ({ text }) => (
  <div className="self-start bg-[#444444] text-white text-[1rem] max-w-[70%] px-3 py-2 rounded-xl rounded-bl-none">
    {text}
  </div>
);

const ConversationMobileView = ({ conversation }) => {
  const [inputValue, setInputValue] = useState('');
  const [images, setImages] = useState([]);
  const [messages, setMessages] = useState([
    { from: 'other', text: `Salut ${conversation.name}, ça va ?` },
    { from: 'other', text: 'Merci pour ton super travail !' },
    { from: 'me', text: 'De rien, je suis un super développeur !' },
    { from: 'me', text: 'Tu es dispo samedi pour le projet ?' },
    { from: 'other', text: 'Oui bien sûr, à quelle heure ?' },
    { from: 'other', text: `Salut ${conversation.name}, ça va ?` },
    { from: 'other', text: 'Merci pour ton super travail !' },
    { from: 'me', text: 'De rien, je suis un super développeur !' },
    { from: 'me', text: 'Tu es dispo samedi pour le projet ?' },
    { from: 'other', text: 'Oui bien sûr, à quelle heure ?' },
    { from: 'other', text: `Salut ${conversation.name}, ça va ?` },
  ]);

  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [inputValue]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Adjust height on keyboard open (mobile)
  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = [...images, ...files.slice(0, 5 - images.length)];
    setImages(newImages);
  };

  const handleImageRemove = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
  };

  const handleSendMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    setMessages([...messages, { from: 'me', text: trimmed }]);
    setInputValue('');
    setImages([]);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-black text-white relative ">
      {/* Messages */}
      <div
        ref={scrollContainerRef}
        className="overflow-y-auto bg-[#1A1A1A] pt-2 pb-[110px] relative scroll-smooth"
        style={{ height: viewportHeight - 60 }} // 60 = header height
      >
        <div className="absolute inset-0 z-0 opacity-10 overflow-hidden pointer-events-none">
          <div
            style={{
              backgroundImage: `url(${bgLogo})`,
              backgroundRepeat: 'repeat',
              backgroundSize: '160px',
              transform: 'rotate(35deg)',
              width: '220%',
              height: '220%',
              position: 'absolute',
              top: '-60%',
              left: '-60%',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col gap-2 p-4">
          {messages.map((msg, index) =>
            msg.from === 'me' ? (
              <MyMessage key={index} text={msg.text} />
            ) : (
              <HisMessage key={index} text={msg.text} />
            )
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 w-full px-2 pt-2 pb-4 bg-black rounded-t-[30px] z-50">
        {images.length > 0 && (
          <div className="flex gap-2 overflow-x-auto mb-2 px-2">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden"
              >
                <img
                  src={URL.createObjectURL(image)}
                  alt={`upload-${index}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                <button
                  onClick={() => handleImageRemove(index)}
                  className="absolute top-1 right-1 w-5 h-5 bg-black/70 text-white text-sm rounded-full flex items-center justify-center"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-end rounded-full px-4 py-2 w-full gap-2">
          <button
            onClick={() => fileInputRef.current.click()}
            className="mr-3 text-white text-[1rem]"
          >
            <img src={addImageIcon} className="w-7" alt="Add" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handleImageUpload}
            disabled={images.length >= 5}
          />
          <textarea
            ref={textareaRef}
            rows={1}
            className="bg-transparent text-white text-[1rem] placeholder-white/60 w-full outline-none resize-none overflow-y-auto max-h-[6rem]"
            placeholder="Écrire un message ..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button
            onClick={handleSendMessage}
            className="ml-3 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shrink-0 p-2"
          >
            <img src={sendMessageIcon} alt="Send" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConversationMobileView;
