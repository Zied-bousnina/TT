import ArtistePage from '../pages/ArtistePage';
import FlashsPage from '../pages/FlashsPage';
import TattouagePage from '../pages/TattouagePage';
import { useFilters } from '../contexts/FiltersContext';
import SearchPage from '../pages/SearchPage';

const MainContainerComponent = ({ active, setActive }) => {
  

  const renderContent = () => {
    switch (active) {
      case 'tatouages':
        return <TattouagePage setActive={setActive}/>;
      case 'artistes':
        return <ArtistePage setActive={setActive}/>;
      case 'flashs':
        return <FlashsPage setActive={setActive}/>;
      default:
        return <ArtistePage setActive={setActive}/>;
    }
  };

  return <div className="bg-grey85 w-full h-full py-8 ">{renderContent()}</div>;
};

export default MainContainerComponent;
