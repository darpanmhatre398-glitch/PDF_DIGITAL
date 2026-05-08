/**
 * DeckFlipNavigation Component
 * 
 * 3D Deck Flip animation for internal magazine navigation
 * 
 * Features:
 * - Animates through intermediate pages when jumping
 * - Coverflow/card stack effect
 * - Smooth 3D transforms
 * - Performance optimized
 */

import { motion, AnimatePresence } from 'framer-motion';
import { useMagazineStore } from '@/store/magazineStore';
import { magazinePages } from '@/data/magazine-pages';
import { useEffect, useState } from 'react';

export const DeckFlipNavigation = () => {
  const { isNavigating, navigationTarget, currentPage } = useMagazineStore();
  const [flippingPages, setFlippingPages] = useState<number[]>([]);

  useEffect(() => {
    if (isNavigating && navigationTarget !== null) {
      // Calculate pages to flip through
      const start = Math.min(currentPage, navigationTarget);
      const end = Math.max(currentPage, navigationTarget);
      const pages = [];
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      setFlippingPages(pages);
    } else {
      setFlippingPages([]);
    }
  }, [isNavigating, navigationTarget, currentPage]);

  if (!isNavigating || flippingPages.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm pointer-events-none perspective-container">
      <div className="relative w-full max-w-md h-full max-h-[90vh] aspect-[1/1.414]">
        <AnimatePresence>
          {flippingPages.map((pageNum, index) => {
            const page = magazinePages[pageNum];
            if (!page) return null;

            const delay = index * 0.08;
            const zIndex = flippingPages.length - index;

            return (
              <motion.div
                key={`flip-${pageNum}`}
                initial={{
                  rotateY: 0,
                  x: 0,
                  scale: 1,
                  opacity: 1,
                }}
                animate={{
                  rotateY: -180,
                  x: index % 2 === 0 ? -100 : 100,
                  scale: 0.8,
                  opacity: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.6,
                  delay,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                className="absolute inset-0 bg-magazine-page shadow-2xl will-change-transform gpu-accelerated"
                style={{
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  zIndex,
                }}
              >
                <div className="w-full h-full flex items-center justify-center p-12">
                  <div className="text-center">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="forbes-headline text-4xl text-primary mb-4"
                    >
                      Page {pageNum + 1}
                    </motion.div>
                    <div className="h-px w-24 bg-accent mx-auto" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
