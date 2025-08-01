import axios from '../axios';

export const getAllDiscussions = async (token) => {
  try {
    const response = await axios.get('/discussions', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des discussions :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};


// ✅ GET - Récupérer les messages d'une conversation spécifique
export const getMessagesByConversationId = async (conversationId, token) => {
  try {
    const response = await axios.get(`/messages/${conversationId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data, // list of messages formatted as 'me' or 'other'
    };
  } catch (error) {
    console.error(`❌ Erreur lors de la récupération des messages de la conversation ${conversationId} :`, error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ POST - Envoyer un message avec contenu texte et images
export const sendMessage = async ({ receiverId, content, images = [], token }) => {
  try {
    const formData = new FormData();
    formData.append('receiver', receiverId);
    formData.append('content', content);

    // Ajout des images si présentes
    images.forEach((image) => {
      formData.append('images', image); // ⚠️ le champ s'appelle 'images' et doit être répété pour chaque fichier
    });

    const response = await axios.post('/messages', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data, // message envoyé
    };
  } catch (error) {
    console.error('❌ Erreur lors de l’envoi du message :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};


// ✅ POST - Récupérer les projets d’un artiste
export const getProjectsByArtisteId = async (artisteId, token) => {
  try {
    const response = await axios.post(
      `/project_by_artiste/${artisteId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return {
      success: true,
      status: response.status,
      data: response.data, // liste des projets
    };
  } catch (error) {
    console.error(`❌ Erreur lors de la récupération des projets de l'artiste ${artisteId} :`, error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

    
export const createConversation = async (receiverId, token) => {
  try {
    const response = await axios.post(
      '/create_conversation',
      {
        receiver: receiverId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return {
      success: true,
      status: response.status,
      data: response.data, // peut contenir l’ID de la conversation
    };
  } catch (error) {
    console.error('❌ Erreur lors de la création de la conversation :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.response?.data?.detail || error.message || 'Erreur inconnue',
    };
  }
};