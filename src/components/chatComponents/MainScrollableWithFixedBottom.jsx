import React, { useState, useRef, useEffect } from 'react';
import addImageIcon from '../../assets/icons/add_image_icon.svg';
import sendMessageIcon from '../../assets/icons/send_message_icon.svg';
import ScrollViewIndicator from './ScrollViewIndicator';
import { useAuth } from '../../contexts/AuthContext';
import { sendMessage } from '../../api/services/ChatApi';

const MainScrollableWithFixedBottom = ({
  selectedConversation,
  setShowLeftSidebar,
  messages,
  setMessages,
  showLeftSidebar,
  artisteUserId,
  loadingMessages, // 👈 ici
  refreshConversations,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [images, setImages] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const bottomRef = useRef(null);
  const scrollRef = useRef(null);
  const [bottomHeight, setBottomHeight] = useState(0);
  const { user } = useAuth();
  const [isSending, setIsSending] = useState(false);

  const updateHeight = () => {
    if (bottomRef.current) {
      const height = bottomRef.current.offsetHeight;
      setBottomHeight(height);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [inputValue]);

  useEffect(() => {
    const observer = new ResizeObserver(updateHeight);
    if (bottomRef.current) observer.observe(bottomRef.current);
    updateHeight();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files.slice(0, 5 - images.length)]);
  };

  const handleImageRemove = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
  };

  const handleSendMessage = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed && images.length === 0) return;
    if (!artisteUserId || isSending) return;

    setIsSending(true); // ⏳ Start sending

    const res = await sendMessage({
      receiverId: artisteUserId,
      content: trimmed,
      images,
      token: user.token,
    });

    if (res.success) {
      const localImageUrls = images.map((img) => URL.createObjectURL(img));

      setMessages((prev) => [
        ...prev,
        {
          from: 'me',
          text: trimmed,
          _id: res.data._id,
          date: res.data.date,
          images:
            res.data.images?.length > 0 ? res.data.images : localImageUrls,
        },
      ]);

      setInputValue('');
      setImages([]);
      refreshConversations();
    } else {
      console.error('Échec de l’envoi du message :', res.message);
    }

    setIsSending(false); // ✅ Done sending
  };

  return (
    <div
      className="relative w-full h-full flex flex-col bg-[#1a1a1a]"
      style={{
        backgroundImage: `url('/bg_logo_icon.svg')`,
        backgroundRepeat: 'repeat',
        backgroundSize: '100px 100px',
      }}
    >
      {selectedConversation != null && (
        <div className="w-full h-16 flex items-center px-6 py-4 bg-black text-white justify-between">
          <div className="flex items-center gap-3">
            <img
              src={selectedConversation.avatar}
              alt="Avatar"
              className="w-10 h-10 rounded-full bg-gray-400 object-cover"
            />
            <p className="text-base font-medium">{selectedConversation.name}</p>
          </div>
          {!showLeftSidebar && (
            <button
              onClick={() => setShowLeftSidebar(true)}
              className="bg-grey85 py-2 px-4 text-white rounded-full text-sm"
            >
              Projets
            </button>
          )}
        </div>
      )}
      <div
        ref={scrollRef}
        className="overflow-y-auto px-4 scrollbar-hide flex flex-col h-full gap-2 items-center justify-center"
      >
        {selectedConversation && loadingMessages ? (
          <div className="flex flex-col items-center justify-center mt-8">
            <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin" />
            <p className="text-white/50 mt-2 text-sm">
              Chargement des messages...
            </p>
          </div>
        ) : selectedConversation && messages.length > 0 ? (
          <ScrollViewIndicator
            bottomHeight={bottomHeight}
            messages={messages}
            setMessages={setMessages}
          />
        ) : selectedConversation && messages.length === 0 ? (
          <div className="text-white/50 text-sm mt-8">
            Aucun message pour cette conversation.
          </div>
        ) : null}
      </div>

      {selectedConversation && (
        <div
          className="bottom-fixed flex flex-col w-full bg-black px-4 py-4 rounded-t-3xl"
          ref={bottomRef}
        >
          {images.length > 0 && (
            <div className="flex gap-2 mb-2 px-2">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative w-16 h-16 rounded-md overflow-hidden"
                >
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`upload-${index}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => handleImageRemove(index)}
                    className="absolute top-1 right-1 w-5 h-5 bg-black/70 text-white rounded-full flex items-center justify-center"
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
              className="text-white"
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
              className="bg-transparent text-white placeholder-white/60 w-full outline-none resize-none overflow-y-auto max-h-[6rem] scrollbar-hide"
              placeholder="Écrire un message ..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            <button
              onClick={handleSendMessage}
              className={`ml-3 w-10 h-10 rounded-full flex items-center justify-center shrink-0 p-2 ${
                isSending
                  ? 'bg-gray-500 cursor-not-allowed'
                  : 'bg-white text-black'
              }`}
              disabled={isSending}
            >
              <img src={sendMessageIcon} alt="Send" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainScrollableWithFixedBottom;
