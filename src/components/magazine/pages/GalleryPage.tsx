/**
 * GalleryPage Component
 * 
 * Multi-image grid layout for showcasing collections
 */

import { motion } from 'framer-motion';
import { PageContainer } from '../layout/PageContainer';
import { GalleryContent } from '@/types/magazine';
import { useMagazineStore } from '@/store/magazineStore';

interface GalleryPageProps {
  content: GalleryContent;
}

export const GalleryPage = ({ content }: GalleryPageProps) => {
  const openImagePopup = useMagazineStore((state) => state.openImagePopup);

  return (
    <PageContainer>
      <div className="h-full p-8 flex flex-col">
        {/* Gallery Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg font-bold text-magazine-text mb-5 flex-shrink-0"
        >
          {content.title}
        </motion.h2>

        {/* Image Grid - 2x2 grid that fits perfectly */}
        <div className="grid grid-cols-2 gap-4 flex-1">
          {content.images.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.nativeEvent.stopImmediatePropagation();
                openImagePopup(image.src, image.alt, image.caption);
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Overlay with caption on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white text-sm font-medium">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
