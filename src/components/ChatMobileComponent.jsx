import React, { useState } from 'react';
import ChatMobileNavbar from './ChatMobileNavbar';
import ConversationItem from './ConversationItem';
import notFoundImg from '../assets/icons/chat_not_found_icon.svg';


const filters = ['Tous', 'Non-lus', 'Archivés'];

const ChatMobileComponent = ({ setSelectedConversation, listOfConversations, selectedConversation }) => {
  const [activeSwipeId, setActiveSwipeId] = useState(null);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeFilters, setActiveFilters] = useState(['Tous']);
  const toggleFilter = (filter) => {
    if (filter === 'Tous') {
      setActiveFilters(['Tous']);
    } else {
      const updated = activeFilters.includes(filter)
        ? activeFilters.filter((f) => f !== filter)
        : [...activeFilters.filter((f) => f !== 'Tous'), filter];
      setActiveFilters(updated.length ? updated : ['Tous']);
    }
  };

 

  const filterConversations = (convs) => {
    let result = convs;

    if (!activeFilters.includes('Tous')) {
      if (activeFilters.includes('Non-lus')) {
        result = result.filter((c) => c.unreadCount > 0);
      }
      if (activeFilters.includes('Archivés')) {
        result = result.filter((c) => c.isArchived);
      } else {
        result = result.filter((c) => !c.isArchived);
      }
    }

    return result.filter((conv) =>
      conv.name.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const filteredConversations = filterConversations(listOfConversations);

  return (
    <div className="relative bg-black text-white w-full mx-auto min-h-screen pb-20">
      <ChatMobileNavbar
        searchActive={searchActive}
        setSearchActive={setSearchActive}
        searchText={searchText}
        setSearchText={setSearchText}
      />

      {!searchActive && (
        <div className="flex gap-2 mb-4 px-4">
          {filters.map((tab) => (
            <button
              key={tab}
              onClick={() => toggleFilter(tab)}
              className={`text-sm font-medium text-white px-5 py-2 rounded-full ${
                activeFilters.includes(tab) ? 'bg-[#444444]' : 'bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((msg) => (
            <ConversationItem
              key={msg.id}
              msg={msg}
              activeSwipeId={activeSwipeId}
              setActiveSwipeId={setActiveSwipeId}
              onClickItem={() => setSelectedConversation(msg)}
              isSelected={msg.id === selectedConversation?.id}

            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center mt-20 text-center px-4">
            <img src={notFoundImg} alt="no results" className="w-36 mb-4" />
            <p className="text-white font-[600] text-8 mb-1">
              Aucun message trouvé
            </p>
            <p className="text-white/60 text-sm">
              Essaie un autre mot ou une autre phrase.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMobileComponent;
