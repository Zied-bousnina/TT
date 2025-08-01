import axios from '../axios'; // 🔁 adapte selon ton projet

export const createProject = async ({
  token,
  images, // Array of File objects (ex: depuis un <input type="file" multiple />)
  description, // string
  taille, // string
  emplacement, // string
  budget, // string
  status, // string
  artiste_id, // string (id d'un seul artiste)
}) => {
  try {
    const formData = new FormData();

    if (images && images.length > 0) {
      images.forEach((file) => {
        formData.append('images', file);
      });
    }

    // Autres champs requis
    formData.append('description', description);
    formData.append('taille', taille);
    formData.append('emplacement', emplacement);
    formData.append('budget', budget);
    formData.append('status', status);
    formData.append('artiste_id', artiste_id); // ✅ string, pas tableau

    const response = await axios.post('/projects/', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
        accept: 'application/json',
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la création du projet :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message,
      detail: error.response?.data?.detail || null,
    };
  }
};

/**
 * 🔍 GET - Récupérer tous les projets de l'utilisateur connecté
 * @param {string} token - Token JWT d'authentification
 * @returns {Promise<{ success: boolean, status: number, data?: any, message?: string }>}
 */
export const getAllProjects = async (token) => {
  try {
    const response = await axios.get('/projects/', {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des projets :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
      detail: error.response?.data?.detail || null,
    };
  }
};

/**
 * 🔍 GET - Récupérer un projet spécifique par ID
 * @param {string} id - ID du projet
 * @param {string} token - Token JWT d'authentification
 * @returns {Promise<{ success: boolean, status: number, data?: any, message?: string }>}
 */
export const getProjectById = async (id, token) => {
  try {
    const response = await axios.get(`/projects/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data?.project,
    };
  } catch (error) {
    console.error(
      '❌ Erreur lors de la récupération du projet par ID :',
      error
    );
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
      detail: error.response?.data?.detail || null,
    };
  }
};

/**
 * 🔁 PUT - Met à jour les champs d'un projet spécifique
 * @param {Object} params
 * @param {string} params.projectId - ID du projet à modifier
 * @param {string} params.token - JWT d'authentification
 * @param {Object} params.fields - Champs à mettre à jour (ex: { shop, status, date, time })
 * @returns {Promise<{ success: boolean, status: number, data?: any, message?: string }>}
 */
export const updateProject = async ({ projectId, token, fields }) => {
  try {
    console.log('hello', fields);

    // 🔍 Generate cURL command (for debug)
    const curlCommand = [
      `curl --location --request PUT 'https://YOUR_API_BASE_URL/projects/${projectId}'`,
      `--header 'Authorization: Bearer ${token}'`,
      `--header 'Content-Type: application/json'`,
      `--header 'Accept: application/json'`,
      `--data '${JSON.stringify(fields, null, 2)}'`,
    ].join(' \\\n');

    console.log('📤 Equivalent cURL:\n', curlCommand);

    // ✅ Send actual request
    const response = await axios.put(`/projects/${projectId}`, fields, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du projet :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
      detail: error.response?.data?.detail || null,
    };
  }
};

/**
 * ✍️ POST - Laisser un avis sur un projet terminé
 * @param {Object} params
 * @param {string} params.token - JWT d'authentification
 * @param {string} params.projectId - ID du projet concerné
 * @param {string} params.artistId - ID de l'artiste concerné
 * @param {Object} params.avisData - Données de l'avis ({ avis, message, date })
 * @param {File} [params.image] - Image facultative (type File depuis un input)
 * @returns {Promise<{ success: boolean, status: number, data?: any, message?: string }>}
 */
export const leaveReview = async ({
  token,
  projectId,
  artistId,
  avisData,
  image,
}) => {
  try {
    const formData = new FormData();

    // 📝 Avis en JSON stringifié
    const avisString = JSON.stringify(avisData);
    formData.append('avis', avisString);

    // 📸 Image facultative
    if (image) {
      formData.append('image', image);
    }

    // 📦 Log du payload
    console.log('📤 Payload envoyé :', {
      url: `/avis/${artistId}/${projectId}`,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      avisData,
      image,
    });

    const response = await axios.post(
      `/avis/${artistId}/${projectId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
          Accept: 'application/json',
        },
      }
    );

    console.log('✅ Avis envoyé avec succès :', response);

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de l’envoi de l’avis :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message,
      detail: error.response?.data?.detail || null,
    };
  }
};

/**
 * 🖼️ PUT - Met à jour la couverture d'un projet
 * @param {Object} params
 * @param {string} params.projectId - ID du projet
 * @param {string} params.token - JWT d'authentification
 * @param {File} params.couvertureFile - Fichier image (type File)
 * @returns {Promise<{ success: boolean, status: number, data?: any, message?: string }>}
 */
export const updateProjectCouverture = async ({
  projectId,
  token,
  couvertureFile,
}) => {
  try {
    const formData = new FormData();
    formData.append('couverture', couvertureFile); // 📎 Ajout du fichier image

    const response = await axios.put(
      `/project/${projectId}/couverture`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
          Accept: 'application/json',
        },
      }
    );

    return {
      success: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour de la couverture :', error);
    return {
      success: false,
      status: error.response?.status || 500,
      message: error.message || 'Erreur inconnue',
      detail: error.response?.data?.detail || null,
    };
  }
};
