import { useEffect, useState, useRef } from 'react';

import ChatPageHeader from '../components/PageHeader';
import ChatMobileComponent from '../components/ChatMobileComponent';
import MainScrollableWithFixedBottom from '../components/chatComponents/MainScrollableWithFixedBottom';
import ProjectSidebar from '../components/chatComponents/ProjectsSideBar';
import BottomNavbar from '../components/BottomNavbar';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  getAllDiscussions,
  getMessagesByConversationId,
  getProjectsByArtisteId,
  createConversation,
} from '../api/services/ChatApi';

const ChatPage = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [showLeftSidebar, setShowLeftSidebar] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectLoading, setProjectLoading] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const [pendingConversationData, setPendingConversationData] = useState(null);
  const isMobile = windowWidth <= 744;
  const isLargeScreen = windowWidth > 949;
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 👇 extrait à déplacer hors du useEffect pour être réutilisable
  const fetchDiscussions = async () => {
    try {
      const res = await getAllDiscussions(user.token);
      if (res.success) {
        const formatted = res.data.map((d) => ({
          id: d.id,
          name: d.name,
          avatar: d.avatar,
          unreadCount: d.unreadCount,
          artiste_id: d.artiste_id,
          artiste_user_id: d.artiste_user_id,
          lastMessage: {
            content: d.lastMessage?.content || '',
            date: new Date(d.lastMessage?.date).toLocaleDateString('fr-FR'),
          },
        }));
        setConversations(formatted);
      }
    } catch (error) {
      console.error('❌ Exception dans fetchDiscussions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.token) {
      setLoading(true);
      fetchDiscussions();
    }
  }, [user.token]);
  useEffect(() => {
    const fetchMessages = async () => {
      if (selectedConversation && user?.token) {
        setMessages([]);
        setLoadingMessages(true);
        const res = await getMessagesByConversationId(
          selectedConversation.id,
          user.token
        );
        if (res.success && res.data?.messages) {
          setMessages(res.data.messages);
        }
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [selectedConversation, user.token]);

  useEffect(() => {
    const fetchProjects = async () => {
      if (selectedConversation?.artiste_id && user?.token) {
        setProjectLoading(true);
        const res = await getProjectsByArtisteId(
          selectedConversation.artiste_id,
          user.token
        );
        if (res.success && res.data?.projects) {
          setProjects(res.data.projects);
        }
        setProjectLoading(false);
      }
    };

    fetchProjects();
  }, [selectedConversation, user.token]);

const hasHandledInitialPendingConversation = useRef(false);

useEffect(() => {
  const state = location.state;
  if (
    !state?.createConversation ||
    !state?.receiverId ||
    !state?.name ||
    !state?.avatar ||
    !state?.artisteId ||
    !user?.token
  ) {
    return;
  }


  const existing = conversations.find(
    (conv) => conv.artiste_user_id === state.receiverId
  );

  if (existing) {
    // ✅ La conversation existe, on la sélectionne et on fetch les messages
    setSelectedConversation(existing);

    (async () => {
      setMessages([]);
      setLoadingMessages(true);
      const res = await getMessagesByConversationId(existing.id, user.token);
      if (res.success && res.data?.messages) {
        setMessages(res.data.messages);
      }
      setLoadingMessages(false);
    })();
  } else {
    // 🕐 Pas encore de conversation → comportement temporaire
    setPendingConversationData({
      name: state.name,
      avatar: state.avatar,
      artiste_user_id: state.receiverId,
    });

    (async () => {
      try {
        setProjectLoading(true);
        const res = await getProjectsByArtisteId(state.artisteId, user.token);
        if (res.success && res.data?.projects) {
          setProjects(res.data.projects);
        }
      } catch (error) {
        console.error('❌ Error fetching projects by artisteId:', error);
      } finally {
        setProjectLoading(false);
      }
    })();
  }

  // ✅ Nettoyer location.state
  navigate(location.pathname, { replace: true });
}, [conversations, user.token]);



useEffect(() => {
  const socket = new WebSocket('wss://easink.onrender.com/ws/chat');

  socket.onopen = () => {
    console.log('✅ WebSocket connecté');
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (!user?.id) return;

      if ((selectedConversation?.id === data._id) && (data.To === user.id)) {
        setMessages((prev) => [
          ...prev,
          {
            from: 'other',
            text: data.message,
            _id: data._id,
            date: data.date,
            images: data.images || [], // ✅ ajout des images reçues
          },
        ]);

        setConversations((prevConversations) =>
          prevConversations.map((conv) =>
            conv.id === data.from
              ? {
                  ...conv,
                  lastMessage: {
                    content: data.message,
                    date: new Date(data.date).toLocaleDateString('fr-FR'),
                  },
                  unreadCount:
                    selectedConversation?.id === data.from
                      ? conv.unreadCount
                      : conv.unreadCount + 1,
                }
              : conv
          )
        );
      }
    } catch (err) {
      console.error('❌ Erreur parsing message WebSocket:', err);
    }
  };

  socket.onerror = (err) => {
    console.error('❌ WebSocket error:', err);
  };

  socket.onclose = () => {
    console.log('🔌 WebSocket fermé');
  };

  return () => {
    socket.close();
  };
}, [selectedConversation, user.id]);


  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#1A1A1A] h-screen overflow-x-hidden">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (isMobile) {
    return (
      <div className="h-screen bg-[#010101] text-white flex flex-col justify-center">
        <div className="text-center text-grey50 text-sm py-2">
          ⚠️ Page en cours de développement
        </div>
        <BottomNavbar page="messages" />
      </div>
    );
  }

  const shouldShowLeftSidebar =
    isLargeScreen || (!showLeftSidebar && !isLargeScreen);
  const shouldShowRightSidebar = showLeftSidebar;

  // 🔁 Construire une conversation simulée si on est en attente
 const conversationToShow =
  selectedConversation ||
  (pendingConversationData && {
    id: null,
    name: pendingConversationData.name,
    avatar: pendingConversationData.avatar,
    artiste_user_id: pendingConversationData.artiste_user_id,
    unreadCount: 0,
    lastMessage: { content: '', date: '' },
  });

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      <ChatPageHeader
        toggleSidebar={() => setShowLeftSidebar(!showLeftSidebar)}
      />

      <div className="flex flex-1 overflow-hidden">
        {shouldShowLeftSidebar && (
          <aside className="w-72 min-w-[20rem] max-w-sm flex-shrink-0 py-4 overflow-y-auto border-r border-grey70 h-screen scrollbar-hide">
            <ChatMobileComponent
              selectedConversation={selectedConversation}
              setSelectedConversation={setSelectedConversation}
              listOfConversations={conversations}
            />
          </aside>
        )}

        <main className="flex-1">
          <MainScrollableWithFixedBottom
            selectedConversation={conversationToShow}
            setShowLeftSidebar={setShowLeftSidebar}
            showLeftSidebar={showLeftSidebar}
            messages={messages}
            setMessages={setMessages}
            artisteUserId={conversationToShow?.artiste_user_id}
            loadingMessages={loadingMessages}
            setSelectedConversation={setSelectedConversation} // 👈 ajoute aussi ça
            setConversations={setConversations}
            conversations={conversations}
            refreshConversations={fetchDiscussions}
          />
        </main>

        {shouldShowRightSidebar && (
          <aside className="w-64 min-w-[20rem] max-w-sm flex-shrink-0 border-l border-grey70 bg-grey85">
            <ProjectSidebar
              setShowLeftSidebar={setShowLeftSidebar}
              loading={projectLoading}
              projects={projects}
            />
          </aside>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
