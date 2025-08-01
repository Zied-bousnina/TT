// models/Flash.js
class Flash {
  constructor({
    id,
    image,
    artistName,
    location,
    isFavorite = false,
    tags = [],
  }) {
    this.id = id;
    this.image = image;
    this.artistName = artistName;
    this.location = location;
    this.isFavorite = isFavorite;
    this.tags = tags; // Liste de tags (ex: ['Fine Line', 'Dotwork'])
  }
}

export default Flash;
