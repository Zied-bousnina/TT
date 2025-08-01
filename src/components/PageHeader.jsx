import logo from '../assets/images/logo-placeholder.svg';
import artisteIcon from '../assets/icons/articles.svg';
import flashIcon from '../assets/icons/flashs.svg';
import tatouagesIcon from '../assets/icons/tatouages.svg';
import { useNavigate } from 'react-router-dom';
import HeaderSectionMenu from './HeaderSectionMenu';

import { useAuth } from '../contexts/AuthContext';

const PageHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="h-auto bg-black flex items-center justify-between px-8 shadow-md w-full border-b border-b-[#444444] relative">
      {/* Logo à gauche */}
      <div className="flex items-center pr-10 py-[1.3rem]" onClick={() => navigate("/")}>
        <img src={logo} alt="logo" className="w-10" />
      </div>

      {/* Navigation centrale */}
      <ul className="flex items-center gap-8 text-sm text-white font-medium py-[1.3rem]">
        <li
          className="group flex items-center gap-2 cursor-pointer h-full"
          onClick={() => navigate('/?goto=artistes')}
        >
          <img
            src={artisteIcon}
            alt="artist"
            className="w-7 group-hover:scale-110 transition"
          />
          <span>Artistes</span>
        </li>
        <li
          className="group flex items-center gap-2 cursor-pointer h-full"
          onClick={() => navigate('/?goto=flashs')}
        >
          <img
            src={flashIcon}
            alt="flash"
            className="w-7 group-hover:scale-110 transition"
          />
          <span>Flashs</span>
        </li>
        <li
          className="group flex items-center gap-2 cursor-pointer h-full"
          onClick={() => navigate('/?goto=tatouages')}
        >
          <img
            src={tatouagesIcon}
            alt="tattoo"
            className="w-7 group-hover:scale-110 transition"
          />
          <span>Tatouages</span>
        </li>
      </ul>

      {/* Menu burger + UserMenu */}
      <HeaderSectionMenu />
    </header>
  );
};

export default PageHeader;
