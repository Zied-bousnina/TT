import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProjectsMobileComponent from '../components/ProjectComponents/ProjectsMobileComponent';
import ProjectDetailsComponent from '../components/ProjectComponents/ProjectDetailsComponent';
import SuccessModal from '../components/SuccessModal';
import ProjectDetailsMobileComponent from '../components/ProjectComponents/ProjectDetailsMobileComponent';
import { useAuth } from '../contexts/AuthContext';
import { getAllProjects, getProjectById } from '../api/services/ProjectApi';

const ProjectPage = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loadingProjectDetails, setLoadingProjectDetails] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const hasHandledInitialSelection = useRef(false);

  const isMobileScreen = windowWidth <= 744;

  // ✅ Resize handler
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ✅ Récupération des projets
  useEffect(() => {
    const fetchProjects = async () => {
      setLoadingProjects(true);
      const res = await getAllProjects(user.token);
      if (res.success) {
        setProjects(res.data.projects || []);
      } else {
        console.error('Erreur récupération projets :', res.message);
      }
      setLoadingProjects(false);
    };

    if (user.token) fetchProjects();
  }, [user.token]);

  // ✅ Sélection automatique depuis l'URL
  useEffect(() => {
    if (hasHandledInitialSelection.current) return;
    if (loadingProjects || loadingProjectDetails || projects.length === 0) return;

    const queryParams = new URLSearchParams(location.search);
    const idFromURL = queryParams.get('id');

    const found = idFromURL
      ? projects.find((p) => p._id === idFromURL)
      : projects[0];

    if (found) {
      hasHandledInitialSelection.current = true;
      handleProjectSelect(found);
    }
  }, [projects, loadingProjects, loadingProjectDetails, location.search]);

  // ✅ Ajout dans l'URL lors de sélection manuelle
  const handleProjectSelect = async (project) => {
    setLoadingProjectDetails(true);
    setSelectedProject(null);
    try {
      const res = await getProjectById(project._id, user.token);
      if (res.success) {
        setSelectedProject(res.data);

        const queryParams = new URLSearchParams(location.search);
        queryParams.set('id', project._id);
        navigate(
          {
            pathname: location.pathname,
            search: queryParams.toString(),
          },
          { replace: false }
        );
      } else {
        console.error('❌ Erreur chargement projet par ID :', res.message);
      }
    } catch (error) {
      console.error('❌ Erreur API projet ID :', error);
    }
    setLoadingProjectDetails(false);
  };

  // ✅ Modal succès (ex: après création/modif de projet)
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    if (queryParams.get('success') === 'true') {
      setShowSuccessModal(true);
      queryParams.delete('success');
      navigate(
        {
          pathname: location.pathname,
          search: queryParams.toString(),
        },
        { replace: true }
      );
    }
  }, [location, navigate]);

  // ✅ Loader global
  if (loadingProjects) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#1A1A1A] h-screen overflow-x-hidden">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      {!isMobileScreen && <PageHeader />}

      {isMobileScreen ? (
        <div className="flex-1 flex flex-col">
          {loadingProjectDetails ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
            </div>
          ) : selectedProject ? (
            <ProjectDetailsMobileComponent
              selectedProject={selectedProject}
              setSelectedProject={setSelectedProject}
            />
          ) : (
            <ProjectsMobileComponent
              projects={projects}
              selectedProject={selectedProject}
              setSelectedProject={setSelectedProject}
              onProjectSelect={handleProjectSelect}
            />
          )}
        </div>
      ) : (
        <div className="flex flex-1 overflow-hidden">
          <aside className="w-72 min-w-[25.5625rem] max-w-sm flex-shrink-0 overflow-y-auto h-screen scrollbar-hide border-grey70 border-r hidden sm:block">
            <ProjectsMobileComponent
              projects={projects}
              selectedProject={selectedProject}
              setSelectedProject={setSelectedProject}
              onProjectSelect={handleProjectSelect}
            />
          </aside>

          <main className="flex-1 relative overflow-y-auto scroll h-full bg-[#1A1A1A] scrollbar-hide">
            {loadingProjectDetails ? (
              <div className="flex h-full items-center justify-center">
                <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              </div>
            ) : (
              <ProjectDetailsComponent
                selectedProject={selectedProject}
                setSelectedProject={setSelectedProject}
              />
            )}
          </main>
        </div>
      )}

      {showSuccessModal && (
        <SuccessModal onClose={() => setShowSuccessModal(false)} />
      )}
    </div>
  );
};

export default ProjectPage;
