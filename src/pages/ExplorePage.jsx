import { useRef, useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ArtistCard from '../components/ArtistCard';
import FlashCard from '../components/FlashCard';
import Artist from '../models/Artist';
import Flash from '../models/Flash';
import testImage1 from '../assets/images/test_image_1.png';
import testImage2 from '../assets/images/test_image_2.png';
import testImage3 from '../assets/images/test_image_3.png';
import testImage4 from '../assets/images/test_image_4.png';
import testImage5 from '../assets/images/test_image_5.png';
import testImageFlash1 from '../assets/images/flash_image_1.png';
import testImageFlash2 from '../assets/images/flash_image_2.png';
import testImageFlash3 from '../assets/images/flash_image_3.jpg';
import testImageFlash4 from '../assets/images/flash_image_4.png';
import Tattoo from '../models/Tattoo';
import TattooCard from '../components/TattooCard';

const images = [testImage1, testImage2, testImage3, testImage4, testImage5];
const flash = [
  testImageFlash1,
  testImageFlash2,
  testImageFlash3,
  testImageFlash4,
];

const badges = [
  'new',
  'populaire',
  'coup_de_coeur',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
];
const getRandomBadge = () => badges[Math.floor(Math.random() * badges.length)];

const getRandomImages = () => {
  const shuffled = [...images].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
};

const fakeArtistsWithCarousel = Array(8)
  .fill()
  .map(
    (_, index) =>
      new Tattoo({
        id: index + 1,
        name: `Carousel Artist ${index + 1}`,
        location: 'Studio, Ville',
        rating: 4.7,
        reviewsCount: 25 + index,
        tags: ['Fineline', 'Dotwork', 'hello', 'alo', 'alo1'],
        badge: getRandomBadge(),
        images: getRandomImages(),
      })
  );

const fakeArtists = Array(7)
  .fill()
  .map(
    (_, index) =>
      new Artist({
        id: index + 1,
        name: 'Artist Name',
        location: 'Shop, City',
        rating: 4.6,
        reviewsCount: 39,
        tags: ['Tag2', 'Tag3', 'Tag4', 'Tag5', 'Tag6', 'Tag7', 'Tag8'],
        badge: getRandomBadge(),
        image: images[index % images.length],
      })
  );

const getRandomFlashImage = () =>
  flash[Math.floor(Math.random() * flash.length)];

const fakeFlashes = Array(7)
  .fill()
  .map(
    (_, index) =>
      new Flash({
        id: index + 1,
        image: getRandomFlashImage(),
        artistName: 'Artist Name',
        location: 'Shop, City',
        isFavorite: false,
      })
  );

const setupMobileDragScroll = (ref) => {
  const el = ref?.current;
  if (!el) return () => {};

  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;

  const handleMouseDown = (e) => {
    if (window.innerWidth >= 768) return;
    isDragging = true;
    startX = e.pageX - el.offsetLeft;
    scrollLeft = el.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = x - startX;
    el.scrollLeft = scrollLeft - walk;
  };

  const stopDrag = () => {
    isDragging = false;
  };

  el.addEventListener('mousedown', handleMouseDown);
  el.addEventListener('mousemove', handleMouseMove);
  el.addEventListener('mouseleave', stopDrag);
  el.addEventListener('mouseup', stopDrag);

  return () => {
    el.removeEventListener('mousedown', handleMouseDown);
    el.removeEventListener('mousemove', handleMouseMove);
    el.removeEventListener('mouseleave', stopDrag);
    el.removeEventListener('mouseup', stopDrag);
  };
};

const ExplorePage = () => {
  const artistScrollRef = useRef(null);
  const flashScrollRef = useRef(null);
  const carouselScrollRef = useRef(null);

  useEffect(() => {
    const cleanup = setupMobileDragScroll(artistScrollRef);
    return cleanup;
  }, []);

  useEffect(() => {
    const cleanup = setupMobileDragScroll(flashScrollRef);
    return cleanup;
  }, []);

  useEffect(() => {
    const cleanup = setupMobileDragScroll(carouselScrollRef);
    return cleanup;
  }, []);

  const scrollLeft = (ref) => {
    ref.current?.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = (ref) => {
    ref.current?.scrollBy({ left: 300, behavior: 'smooth' });
  };
  const handleVoirPlusClick = () => {
    console.log('Voir plus clicked');
  };
  return (
    <div className="min-h-screen text-white">
      {/* Section Artistes · Populaires */}
      <section className="mb-8 relative">
        <div className="flex justify-between items-center mb-4 px-8">
          <p className="text-lg font-medium">Artistes · Populaires</p>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scrollLeft(artistScrollRef)}
              className="w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={() => scrollRight(artistScrollRef)}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
        <div
          ref={artistScrollRef}
          className="overflow-x-auto hide-scrollbar px-8"
        >
          <div className="flex gap-4 w-max select-none">
            {fakeArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
            <div
              onClick={handleVoirPlusClick}
              className="flex items-center justify-center  rounded-lg cursor-pointer p-8"
            >
              <span className="text-md font-semibold text-white underline underline-offset-8">
                Voir plus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Flashs · Populaires */}
      <section className="mb-8 relative">
        <div className="flex justify-between items-center mb-4 px-8">
          <p className="text-lg font-medium">Flashs · Populaires</p>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scrollLeft(flashScrollRef)}
              className="w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={() => scrollRight(flashScrollRef)}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
        <div
          ref={flashScrollRef}
          className="overflow-x-auto hide-scrollbar px-8"
        >
          <div className="flex gap-4 w-max select-none">
            {fakeFlashes.map((flash) => (
              <FlashCard key={flash.id} flash={flash} />
            ))}
            <div
              onClick={handleVoirPlusClick}
              className="flex items-center justify-center  rounded-lg cursor-pointer p-8"
            >
              <span className="text-md font-semibold text-white underline underline-offset-8">
                Voir plus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Artistes · En vedette */}
      <section className="mb-8 relative">
        <div className="flex justify-between items-center mb-4 px-8">
          <p className="text-lg font-medium">Artistes · En vedette</p>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scrollLeft(carouselScrollRef)}
              className="w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={() => scrollRight(carouselScrollRef)}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
        <div
          ref={carouselScrollRef}
          className="overflow-x-auto hide-scrollbar px-8"
        >
          <div className="flex gap-4 w-max select-none">
            {fakeArtistsWithCarousel.map((artist) => (
              <TattooCard key={artist.id} artist={artist} />
            ))}

            <div
              onClick={handleVoirPlusClick}
              className="flex items-center justify-center  rounded-lg cursor-pointer p-8"
            >
              <span className="text-md font-semibold text-white underline underline-offset-8">
                Voir plus
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExplorePage;
