import axios from '../axios';

// ✅ GET - Récupérer tous les artistes
export const getAllArtistes = async () => {
  try {
    const response = await axios.get('/artistes');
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
export const getArtisteById = async (id) => {
  try {
    const response = await axios.get(`/artiste/${id}`);
    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la récupération de l'artiste ${id} :`,
      error
    );
    return handleApiError(error);
  }
};

export const getArtistesByCategory = async () => {
  try {
    const response = await axios.get(`/artistes/category/`);
    return {
      success: true,
      status: response.status,
      data: response.data, // contient : { nouveaux: [], coups_coeur: [], populaires: [], flashs: [], tatouages: [] }
    };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la récupération des artistes pour la catégorie:`,
      error
    );
    return handleApiError(error);
  }
};

export const getFavouriteArtistes = async (token) => {
  console.log(token);

  try {
    const response = await axios.get('/get_fav_artistes/', {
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
      '❌ Erreur lors de la récupération des artistes favoris :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message,
    };
  }
};

// ✅ POST - Ajouter ou retirer un artiste des favoris
export const toggleFavouriteArtiste = async ({
  artiste_id,
  favorite,
  token,
}) => {
  try {
    const response = await axios.post(
      '/fav_artiste/',
      {
        favorite,
        artiste_id,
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
      '❌ Erreur lors de la mise à jour du favori artiste :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ GET - Récupérer tous les artistes ajoutés aux favoris (tous les utilisateurs)
export const getAllFavouriteArtistes = async (token) => {
  try {
    const response = await axios.get('/all_fav_artistes/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data, // tableau d’artistes
    };
  } catch (error) {
    console.error(
      '❌ Erreur lors de la récupération de tous les artistes favoris :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

export const getArtisteConfigById = async (id) => {
  try {
    const response = await axios.get(`/artiste_config/${id}`);
    return {
      success: true,
      status: response.status,
      data: response.data, // contient { taille, emplacement, arrhes }
    };
  } catch (error) {
    console.error(`❌ Erreur lors de la récupération de la config de l'artiste ${id} :`, error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};

// ✅ GET - Récupérer un artiste par son user_name
export const getArtisteByUserName = async (userName) => {
  try {
    const response = await axios.get(`/artiste_by_name/${userName}`);
    return {
      success: true,
      status: response.status,
      data: response.data, // contient les infos de l'artiste
    };
  } catch (error) {
    console.error(`❌ Erreur lors de la récupération de l'artiste "${userName}" :`, error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
    };
  }
};