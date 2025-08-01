// models/Artist.js
export default class Artist {
  constructor({
    id,
    name,
    location,
    rating,
    reviewsCount,
    tags,
    badge,
    image,
  }) {
    this.id = id;
    this.name = name;
    this.location = location;
    this.rating = rating;
    this.reviewsCount = reviewsCount;
    this.tags = tags;
    this.badge = badge;
    this.image = image;
  }
}
