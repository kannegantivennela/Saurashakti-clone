import React, { useState } from 'react';
import { motion } from 'framer-motion';
import gallery1 from '../../assets/images/gallery1.jpg';
import gallery2 from '../../assets/images/gallery2.jpg';
import gallery3 from '../../assets/images/gallery3.jpg';
import gallery4 from '../../assets/images/gallery4.jpg';
import gallery5 from '../../assets/images/gallery5.jpg';
import gallery6 from '../../assets/images/gallery6.jpg';
import gallery7 from '../../assets/images/gallery7.jpg';
import gallery8 from '../../assets/images/gallery8.jpg';
import gallery9 from '../../assets/images/gallery9.jpg';
import gallery10 from '../../assets/images/gallery10.jpg';
import gallery11 from '../../assets/images/gallery11.jpg';
import gallery12 from '../../assets/images/gallery12.jpg';
import gallery13 from '../../assets/images/gallery13.jpg';

const images = [
  gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7,
  gallery8, gallery9, gallery10, gallery11, gallery12, gallery13,
];

const GalleryGrid = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-center">
        {images.map((img, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className="overflow-hidden rounded-lg cursor-pointer"
            onClick={() => setSelectedImg(img)}
          >
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        ))}
      </div>

      {/* Lightbox Overlay */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImg(null)}
        >
          <img
            src={selectedImg}
            alt="Enlarged"
            className="max-w-[90%] max-h-[90%] object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
