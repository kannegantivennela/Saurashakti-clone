import React from 'react';
import GalleryBanner from '../components/gallery/GalleryBanner';
import GalleryGrid from '../components/gallery/GalleryGrid';

const Gallery = () => {
  return (
    <div className="w-full">
      <GalleryBanner />
      <GalleryGrid />
    </div>
  );
};

export default Gallery;
