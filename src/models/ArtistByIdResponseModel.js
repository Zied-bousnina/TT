class ArtistByIdResponseModel {
  constructor(data) {
    this.id = data.id;
    this.name = data.name || '';
    this.avatar = data.avatar || '';

    // Si shops est un objet (et non un tableau), le mettre dans un tableau
    this.shops = Array.isArray(data.shops)
      ? data.shops
      : data.shops
        ? [data.shops]
        : [];

    // Tatouages
    const rawTatouages = Array.isArray(data.tatouages) ? data.tatouages : [];
    this.tatouages = rawTatouages.map((t) => ({
      id: t.id,
      image: t.image,
      type: t.type,
      prix: t.prix || 0,
      tags: Array.isArray(t.tags) ? t.tags : [],
      description: t.description || '',
    }));

    // Flashs
    const rawFlashs = Array.isArray(data.flashs) ? data.flashs : [];
    this.flashs = rawFlashs.map((f) => ({
      id: f.id,
      image: f.image,
      type: f.type,
      prix: f.prix || 0,
      tags: Array.isArray(f.tags) ? f.tags : [],
      description: f.description || '',
    }));

    this.tags = Array.isArray(data.tags) ? data.tags : [];
    this.subTags = Array.isArray(data.sub_tags) ? data.sub_tags : [];

    this.rate = parseFloat(data.rate) || 0;
    this.description = data.description || '';
    this.nextAvailability = data.next_availability || null;

    this.informations = {
      minTarif: data.informations?.min_tarif || 0,
      hourlyTarif: data.informations?.h_tarif || 0,
      pasTatoue: Array.isArray(data.informations?.pas_tatoue)
        ? data.informations.pas_tatoue
        : [],
      specialites: Array.isArray(data.informations?.specialites)
        ? data.informations.specialites
        : [],
    };

    this.avis = Array.isArray(data.avis)
      ? data.avis.map((a) => ({
          user: a.user,
          avis: a.avis,
          message: a.message,
          image: a.image,
          date: a.date,
        }))
      : [];

    this.questions = Array.isArray(data.questions)
      ? data.questions.map((q) => ({
          question: q.q,
          reponse: q.r,
        }))
      : [];
  }

  getMainShop() {
    return (
      this.shops?.[0] || { name: 'Studio inconnu', ville: 'Ville inconnue' }
    );
  }

  getAllShops() {
    return this.shops;
  }

  getAllTatouages() {
    return this.tatouages;
  }

  getAllFlashs() {
    return this.flashs;
  }

  getInformations() {
    return this.informations;
  }

  getAvis() {
    return this.avis;
  }

  getQuestions() {
    return this.questions;
  }

  getTags() {
    return this.tags;
  }

  getSubTags() {
    return this.subTags;
  }

  getRatingText() {
    return `${this.rate.toFixed(1)} (${this.avis.length})`;
  }

  getFormattedMainShopObject() {
    if (!this.shops || this.shops.length === 0) {
      return { name: 'Studio inconnu', city: 'Ville inconnue' };
    }

    const { name, ville } = this.shops[0];
    return {
      name: name || 'Studio inconnu',
      city: ville || 'Ville inconnue',
    };
  }

  getNumberOfAvis() {
    return this.avis.length;
  }

  getNextAvailabilityFormatted() {
    if (!this.nextAvailability) return 'Non précisée';
    if (this.nextAvailability.toLowerCase() === "aujourd'hui")
      return "Aujourd'hui";

    const date = new Date(this.nextAvailability);
    if (isNaN(date.getTime())) return this.nextAvailability;

    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  }
}

export default ArtistByIdResponseModel;
