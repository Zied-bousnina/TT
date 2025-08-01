// models/Project.js

class Project {
  constructor({
    id,
    image,
    status = '', // Ex: "En attente", "Confirmé", "Annulé"
    name,
    shop,
    city,
    date,
    priceMin,
    priceMax,
    type = 'Personnalisé', // "Flash" ou "Personnalisé"
    isArchived = false,

    // Détails complémentaires pour l'affichage
    artistName = '',
    address = '', // Adresse complète
    description = '', // Description du projet
    size = '', // Ex: "Moyen (10 - 15 cm)"
    placement = '', // Ex: "Avant-bras"
    lat = 48.8566, // Coordonnées GPS
    lng = 2.3522,
  }) {
    this.id = id;
    this.image = image;
    this.status = status;
    this.name = name;
    this.shop = shop;
    this.city = city;
    this.date = date;
    this.priceMin = priceMin;
    this.priceMax = priceMax;
    this.type = type;
    this.isArchived = isArchived;

    // Nouveaux attributs
    this.artistName = artistName;
    this.address = address;
    this.description = description;
    this.size = size;
    this.placement = placement;
    this.lat = lat;
    this.lng = lng;
  }
}

export default Project;
