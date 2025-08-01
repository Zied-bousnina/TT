import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import ProjectPage from './pages/ProjectPage';
import ProfilePage from './pages/ProfilePage';
import FavoritePage from './pages/FavoritePage';
import ArtistProfilePage from './pages/ArtistProfilePage';

import { AuthProvider } from './contexts/AuthContext';
import { FiltersProvider } from './contexts/FiltersContext';
import { FavouriteProvider } from './contexts/FavouriteContext';
import AuthSyncer from './contexts/AuthSyncer'; // 👈 Composant pour synchroniser les favoris
import PageDeRecherche from './pages/PageDeRecherche';

function App() {
  return (
    <AuthProvider>
      <FavouriteProvider>
        <FiltersProvider>
          <AuthSyncer />
          <div className="bg-black font-roboto">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chats" element={<ChatPage />} />
              <Route path="/projects" element={<ProjectPage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="/recherche" element={<PageDeRecherche />} />
              <Route path="/favoris" element={<FavoritePage />} />
              <Route path="/artistpage/:username" element={<ArtistProfilePage />} />
            </Routes>
          </div>
        </FiltersProvider>
      </FavouriteProvider>
    </AuthProvider>
  );
}

export default App;
