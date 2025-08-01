import axios from '../axios';

// 🔹 Ajouter une carte bancaire
export const addCard = async (data, token) => {
  try {
    const response = await axios.post(
      '/card',
      {
        card_number: data.card_number,
        expiration_date: data.expiration_date,
        cryptogramme: data.cryptogramme,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ Token JWT
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('❌ Erreur API addCard :', error.response?.data || error.message);
    throw error.response?.data || error;
  }
};

// 🔹 Récupérer les cartes bancaires
export const getCards = async (token) => {
  try {
    const response = await axios.get('/card', {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Token JWT
        Accept: 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('❌ Erreur API getCards :', error.response?.data || error.message);
    throw error.response?.data || error;
  }
};
