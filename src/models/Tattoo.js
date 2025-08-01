// models/Tattoo.js
export default class Tattoo {
  constructor({
    id,
    name,
    location,
    rating,
    reviewsCount,
    tags,
    badge,
    images, // 👈 tableau d’URLs d’images
    isFavorite,
  }) {
    this.id = id;
    this.name = name;
    this.location = location;
    this.rating = rating;
    this.reviewsCount = reviewsCount;
    this.tags = tags;
    this.badge = badge;
    this.images = images || [];
    this.isFavorite = isFavorite;
  }
}
