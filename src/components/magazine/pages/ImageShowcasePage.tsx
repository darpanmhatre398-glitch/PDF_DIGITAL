/**
 * ImageShowcasePage Component
 * 
 * Full-page image display with:
 * - Large, high-quality image
 * - Caption and credit
 * - Click to zoom/popup
 */

import { motion } from 'framer-motion';
import { PageContainer } from '../layout/PageContainer';
import { ImageContent } from '@/types/magazine';
import { useMagazineStore } from '@/store/magazineStore';

interface ImageShowcasePageProps {
  content: ImageContent;
}

export const ImageShowcasePage = ({ content }: ImageShowcasePageProps) => {
  const openImagePopup = useMagazineStore((state) => state.openImagePopup);

  return (
    <PageContainer>
      <div className="h-full flex items-center justify-center p-8 group cursor-pointer"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          e.nativeEvent.stopImmediatePropagation();
          openImagePopup(content.src, content.alt, content.caption);
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-full overflow-hidden rounded-lg shadow-2xl"
        >
          <img
            src={content.src}
            alt={content.alt}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Caption overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
            <p className="text-white text-lg font-medium mb-1">{content.caption}</p>
            {content.credit && (
              <p className="text-white/70 text-sm">{content.credit}</p>
            )}
          </div>
        </motion.div>
      </div>
    </PageContainer>
  );
};
