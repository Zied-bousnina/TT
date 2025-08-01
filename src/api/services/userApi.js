import axios from '../axios'; // adjust path if needed

export const updateUserName = async (userId, newName, token) => {
  try {
    const res = await axios.put(
      `/users/${userId}`,
      { prenom: newName },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return { success: true, data: res.data };
  } catch (error) {
    console.error('❌ Error updating prenom:', error);
    return {
      success: false,
      message: error.response?.data?.message || 'Erreur serveur',
    };
  }
};
