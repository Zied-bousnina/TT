import axios from '../axios';

// ✅ GET - Récupérer tous les artistes
export const getAllTatouages = async () => {
  try {
    const response = await axios.get('/flash_tatouages_by_type/tatouage');
    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des artistes :', error);
    return handleApiError(error);
  }
};

export const getTatouagesByCategory = async () => {
  try {
    const response = await axios.get('/flash_tatouages/category/tatouage');
    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error(
      '❌ Erreur lors de la récupération des tatouages par catégorie :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ GET - Récupérer les tatouages favoris (authentifié)
export const getFavouriteTatouages = async (token) => {
  try {
    const response = await axios.get('/get_fav_tatos/', {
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
    console.error(
      '❌ Erreur lors de la récupération des tatouages favoris :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ POST - Ajouter ou supprimer un tatouage des favoris
export const toggleFavouriteTatouage = async ({ tato_id, favorite, token }) => {
  try {
    const response = await axios.post(
      '/fav_tato/',
      {
        favorite,
        tato_id,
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
      data: response.data,
    };
  } catch (error) {
    console.error(
      '❌ Erreur lors du changement du statut favori du tatouage :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ GET - Récupérer tous les tatouages favoris (tous utilisateurs)
export const getAllFavouriteTatouages = async (token) => {
  try {
    const response = await axios.get('/all_fav_tattos/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data, // tableau de tatouages
    };
  } catch (error) {
    console.error(
      '❌ Erreur lors de la récupération de tous les tatouages favoris :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};
