// models/Tattouage.js
export default class Tattouage {
  constructor({ id, artistId, tags, image, isLiked, type }) {
    this.id = id;
    this.artistId = artistId;
    this.isLiked = isLiked;
    this.tags = tags;
    this.image = image;
    this.type = type;
  }
}
