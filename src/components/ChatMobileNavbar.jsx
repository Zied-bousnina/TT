import searchIcon from '../assets/icons/white_search_icon.svg';

const ChatMobileNavbar = ({
  searchActive,
  setSearchActive,
  searchText,
  setSearchText,
}) => {
  return (
    <div className="flex items-center justify-between mb-4 gap-4 px-6">
      {searchActive ? (
        <>
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Rechercher dans Tous"
            className={`flex-1 px-4 py-4 rounded-3xl text-sm mr-2 text-grey30 placeholder-white/40 transition-colors duration-200 bg-grey85 ${
              searchText.trim() === '' ? '' : 'border border-transparent'
            }`}
          />
          <button
            onClick={() => {
              setSearchText('');
              setSearchActive(false);
            }}
            className="text-sm text-white"
          >
            Annuler
          </button>
        </>
      ) : (
        <>
          <h1 className="text-xl font-semibold">Messages</h1>

          <button
            className="w-10 h-10 bg-grey85 rounded-full flex items-center justify-center"
            onClick={() => setSearchActive(true)}
          >
            <img src={searchIcon} className="w-4" alt="" />
          </button>
        </>
      )}
    </div>
  );
};

export default ChatMobileNavbar;
