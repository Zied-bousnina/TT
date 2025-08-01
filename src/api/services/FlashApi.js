import axios from '../axios';

// ✅ GET - Récupérer tous les artistes
export const getAllFlashs = async () => {
  try {
    const response = await axios.get('/flash_tatouages_by_type/flash');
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

// ✅ GET - Récupérer les flashs par catégorie
export const getFlashsByCategory = async () => {
  try {
    const response = await axios.get('/flash_tatouages/category/flash');
    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error(
      '❌ Erreur lors de la récupération des flashs par catégorie :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message,
    };
  }
};

export const getFlashById = async (id) => {
  try {
    const response = await axios.get(`/flash_tatouages/${id}`);
    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la récupération du flash avec l'ID ${id} :`,
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message,
    };
  }
};

export const getFavouriteFlashs = async (token) => {
  try {
    const response = await axios.get('/get_fav_falshs', {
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
      '❌ Erreur lors de la récupération des flashs favoris :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message,
    };
  }
};

// ✅ POST - Ajouter ou retirer un flash des favoris
export const toggleFavouriteFlash = async ({ flash_id, favorite, token }) => {
  try {
    const response = await axios.post(
      '/fav_flash/',
      {
        favorite,
        flash_id,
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
    console.error('❌ Erreur lors de la mise à jour du favori flash :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ GET - Récupérer tous les flashs ajoutés aux favoris (tous les utilisateurs ou admin)
export const getAllFavouriteFlashs = async (token) => {
  try {
    const response = await axios.get('/all_fav_flashs/', {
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
      '❌ Erreur lors de la récupération de tous les flashs favoris :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

export const reserveFlashTatouage = async ({
  flash_id,
  taille,
  emplacement,
  date,
  heure,
  shop_id,
  status = 'confirmé',
  artiste_id,
  prix,
  message,
  token,
}) => {
  try {
    const response = await axios.post(
      '/flash_tatouages/reserve',
      {
        flash_id,
        taille,
        emplacement,
        date,
        heure,
        shop_id,
        status,
        artiste_id,
        prix,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la réservation du flash tatouage :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.response?.data?.detail || error.message || 'Erreur inconnue',
    };
  }
};

