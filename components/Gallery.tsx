
import React from 'react';

const galleryImages = [
  { src: 'https://picsum.photos/800/600?random=41', alt: 'Completed residential roof with new shingles', category: 'Roofing' },
  { src: 'https://picsum.photos/600/800?random=42', alt: 'Modern home with clean vinyl siding', category: 'Siding' },
  { src: 'https://picsum.photos/800/600?random=43', alt: 'Bright and freshly painted commercial building exterior', category: 'Painting' },
  { src: 'https://picsum.photos/800/600?random=44', alt: 'Custom home construction site with framing complete', category: 'Homebuilding' },
  { src: 'https://picsum.photos/600/800?random=45', alt: 'Detailed view of siding installation', category: 'Siding' },
  { src: 'https://picsum.photos/800/600?random=46', alt: 'A residential home after storm damage repair', category: 'Insurance Claims' },
  { src: 'https://picsum.photos/800/600?random=47', alt: 'Interior room with a fresh, professional paint job', category: 'Painting' },
  { src: 'https://picsum.photos/600/800?random=48', alt: 'Close-up of high-quality architectural shingles on a roof', category: 'Roofing' },
  { src: 'https://picsum.photos/800/600?random=49', alt: 'A large commercial roofing project in progress', category: 'Commercial' },
  { src: 'https://picsum.photos/800/600?random=50', alt: 'A beautiful home in a Montana setting', category: 'Homebuilding' },
  { src: 'https://picsum.photos/600/800?random=51', alt: 'Painter working on exterior trim with precision', category: 'Painting' },
  { src: 'https://picsum.photos/800/600?random=52', alt: 'A roof inspection in progress for an insurance claim', category: 'Insurance Claims' },
];

export const Gallery: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">Our Work</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">A showcase of our commitment to quality craftsmanship and attention to detail.</p>
        </div>
        
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg break-inside-avoid">
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
