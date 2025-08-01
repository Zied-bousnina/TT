import axios from '../axios';

export const signupUser = async ({
  prenom,
  email,
  password,
  created_on,
  role,
}) => {
  const payload = { prenom, email, password, created_on, role };

  try {
    console.log('📤 Payload envoyé à /auth/signup:', payload);

    const response = await axios.post('/auth/signup', payload);

    console.log('✅ Réponse API:', response);

    return {
      success: true,
      status: response.status,
      message: response.data.message || 'Inscription réussie.',
      user: response.data.user,
    };
  } catch (error) {
    console.error('❌ Erreur Axios:', error);

    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const message = error.response?.data?.message;

    let userMessage = 'Une erreur est survenue.';

    switch (status) {
      case 400:
        userMessage = message || 'Requête invalide.';
        break;
      case 408:
        userMessage = 'Seuls les emails professionnels sont acceptés.';
        break;
      case 409:
        userMessage = 'Cette adresse email est déjà utilisée.';
        break;
      case 410:
        userMessage = 'Un membre de votre organisation est déjà inscrit.';
        break;
      case 411:
        userMessage = 'Mot de passe invalide pour l’inscription.';
        break;
      case 412:
        userMessage =
          'Le domaine de l’email ne correspond à aucune organisation connue.';
        break;
      case 421:
        userMessage = 'Échec de l’envoi de l’email.';
        break;
      case 422:
        userMessage =
          'Un ou plusieurs champs obligatoires sont manquants ou invalides.';
        break;
      default:
        userMessage = detail || message || 'Erreur inconnue.';
        break;
    }

    return {
      success: false,
      status,
      message: userMessage,
    };
  }
};

export const verifyOtp = async ({ email, otp }) => {
  const payload = { email, otp };

  try {
    console.log('📤 Payload envoyé à /auth/verifyotp:', payload);

    const response = await axios.post('/auth/verifyotp', payload);

    console.log('✅ OTP vérifié avec succès:', response.data);

    return {
      success: true,
      status: response.status,
      user: response.data.user,
      token: response.data.token,
    };
  } catch (error) {
    console.error('❌ Erreur lors de la vérification OTP:', error);

    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const message = error.response?.data?.message;

    let userMessage = 'Erreur lors de la vérification.';

    switch (status) {
      case 400:
        userMessage = message || 'Le code est incorrect ou a expiré';
        break;
      case 404:
        userMessage = 'Aucun utilisateur associé à cet email.';
        break;
      case 422:
        userMessage = 'Le code OTP ou l’email est invalide.';
        break;
      default:
        userMessage = detail || message || 'Erreur inconnue.';
        break;
    }

    return {
      success: false,
      status,
      message: userMessage,
    };
  }
};

export const signinUser = async ({ email, password }) => {
  const payload = { email, password };

  console.log('the payload used: ', payload);

  try {
    console.log('📤 Payload envoyé à /auth/signin:', payload);

    const response = await axios.post('/auth/login', payload);

    console.log('✅ Connexion réussie :', response.data.verified_email);

    return {
      success: true,
      status: response.status,
      message: response.data.message || 'Connexion réussie.',
      token: response.data.token,
      email: response.data.user.email,
      verified_email: response.data.user.verified_email,
      user: response.data.user, // optionnel si l'API renvoie un objet user
    };
  } catch (error) {
    console.error('❌ Erreur lors de la connexion :', error);

    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const message = error.response?.data?.message;

    let userMessage = 'Une erreur est survenue lors de la connexion.';

    switch (status) {
      case 400:
        userMessage = message || 'Requête invalide.';
        break;
      case 404:
        userMessage = 'Utilisateur introuvable.';
        break;
      case 406:
        userMessage = 'Veuillez vérifier votre email avant de vous connecter.';
        break;
      case 411:
        userMessage = 'Mot de passe invalide pour l’inscription.';
        break;
      case 412:
        userMessage = 'Mot de passe incorrect.';
        break;
      case 422:
        userMessage = 'Champ requis manquant ou invalide.';
        break;
      default:
        userMessage = detail || message || 'Erreur inconnue.';
        break;
    }

    return {
      success: false,
      status,
      message: userMessage,
    };
  }
};

export const sendOtp = async ({ email }) => {
  const payload = { email };

  try {
    console.log('📤 Payload envoyé à /auth/send_otp:', payload);

    const response = await axios.post('/auth/send_otp', payload);

    console.log('✅ OTP envoyé avec succès:', response.data);

    return {
      success: true,
      status: response.status,
      message: response.data.message || 'OTP envoyé avec succès.',
      user: response.data, // Si l'API renvoie l'objet user dans la réponse
    };
  } catch (error) {
    console.error('❌ Erreur lors de l’envoi de l’OTP :', error);

    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const message = error.response?.data?.message;

    let userMessage = 'Une erreur est survenue lors de l’envoi de l’OTP.';

    switch (status) {
      case 404:
        userMessage = 'Aucun utilisateur associé à cet email.';
        break;
      case 421:
        userMessage = 'Échec de l’envoi de l’email.';
        break;
      case 422:
        userMessage = 'L’email est invalide ou manquant.';
        break;
      default:
        userMessage = detail || message || 'Erreur inconnue.';
        break;
    }

    return {
      success: false,
      status,
      message: userMessage,
    };
  }
};

export const forgotPassword = async ({ email }) => {
  const payload = { email };

  try {
    console.log('📤 Payload envoyé à /auth/forgot-password:', payload);

    const response = await axios.post('/auth/forgot-password', payload);

    console.log('✅ Demande de réinitialisation envoyée:', response.data);

    return {
      success: true,
      status: response.status,
      message:
        response.data.message || 'Lien de réinitialisation envoyé par email.',
      user: response.data.user, // Facultatif si besoin d'infos user
    };
  } catch (error) {
    console.error('❌ Erreur lors de la demande de réinitialisation :', error);

    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const message = error.response?.data?.message;

    let userMessage = 'Une erreur est survenue lors de la réinitialisation.';

    switch (status) {
      case 404:
        userMessage = 'Aucun utilisateur trouvé avec cet email.';
        break;
      case 421:
        userMessage = 'Échec de l’envoi de l’email de réinitialisation.';
        break;
      case 422:
        userMessage = 'Email invalide ou manquant.';
        break;
      default:
        userMessage = detail || message || 'Erreur inconnue.';
        break;
    }

    return {
      success: false,
      status,
      message: userMessage,
    };
  }
};


export const setPassword = async ({ userId, newPassword, token }) => {
  const payload = {
    // Pas d'old_password ici car tu veux uniquement setter le nouveau
    new_password: newPassword,
  };

  try {
    console.log('🔐 Changement de mot de passe pour:', userId);

    const response = await axios.put(
      `/users/update_password/${userId}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`, // ⚠️ ton token obtenu via verifyOtp
        },
      }
    );

    console.log('✅ Mot de passe mis à jour :', response.data);
    return {
      success: true,
      status: response.status,
      message: response.data.message || 'Mot de passe mis à jour.',
    };
  } catch (error) {
    console.error('❌ Erreur changement de mot de passe:', error);

    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const message = error.response?.data?.message;

    let userMessage = 'Une erreur est survenue.';

    switch (status) {
      case 400:
        userMessage = message || 'Requête invalide.';
        break;
      case 422:
        userMessage = 'Champs manquants ou invalides.';
        break;
      case 426:
        userMessage = 'Votre ancien mot de passe est incorrect.';
        break;
      default:
        userMessage = detail || message || 'Erreur inconnue.';
        break;
    }

    return {
      success: false,
      status,
      message: userMessage,
    };
  }
};
