class ArtistesByCategoryResponseModel {
  constructor(data) {
    this.nouveaux = this.parseArtistesArray(data.nouveaux || []);
    this.coups_coeur = this.parseArtistesArray(data.coups_coeur || []);
    this.populaires = this.parseArtistesArray(data.populaires || []);
    this.flashs = this.parseFlashArray(data.flashs || []);
    this.tatouages = this.parseFlashArray(data.tatouages || []);
  }

  parseArtistesArray(array) {
    return array.map((a) => ({
      id: a.id,
      name: a.name || '',
      avatar: a.avatar || '',
      rate: parseFloat(a.rate) || 0,
      shops: a.shops || {},
      description: a.description || '',
      informations: a.informations || {},
      tatouages: a.tatouages || [],
      avis: a.avis || [],
      questions: a.questions || [],
      sub_tags: a.sub_tags || [],
      tags: a.tags || [],
      next_availability: a.next_availability || '',
      user_name: a.user_name
    }));
  }

  parseFlashArray(array) {
    return array.map((f) => ({
      id: f.id,
      type: f.type,
      image: f.image,
      name: f.name,
      artiste: f.artiste ? this.parseArtistesArray([f.artiste])[0] : null,
    }));
  }

  getNouveaux() {
    return this.nouveaux;
  }

  getCoupsDeCoeur() {
    return this.coups_coeur;
  }

  getPopulaires() {
    return this.populaires;
  }

  getFlashs() {
    return this.flashs;
  }

  getTatouages() {
    return this.tatouages;
  }
}

export default ArtistesByCategoryResponseModel;
