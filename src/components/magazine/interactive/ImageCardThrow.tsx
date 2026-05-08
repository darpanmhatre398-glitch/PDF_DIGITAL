/**
 * ImageCardThrow Component
 * 
 * Forbes-style 3D Image Modal with "Card Throw" Animation
 * 
 * Features:
 * - Animates image from its original position to center of viewport
 * - 3D flip/toss effect during transition
 * - Reverse animation on close
 * - Dark overlay backdrop
 * - Smooth, hardware-accelerated animations
 */

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';

export const ImageCardThrow = () => {
  const { imagePopup, closeImagePopup } = useMagazineStore();
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Capture source position when popup opens
  useEffect(() => {
    if (imagePopup.isOpen && imagePopup.sourceElement) {
      const rect = imagePopup.sourceElement.getBoundingClientRect();
      setSourceRect(rect);
    }
  }, [imagePopup.isOpen, imagePopup.sourceElement]);

  // Handle ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && imagePopup.isOpen) {
        e.preventDefault();
        e.stopPropagation();
        closeImagePopup();
      }
    };

    window.addEventListener('keydown', handleEsc, true);
    return () => window.removeEventListener('keydown', handleEsc, true);
  }, [imagePopup.isOpen, closeImagePopup]);

  // Calculate animation values
  const getInitialPosition = () => {
    if (!sourceRect) return { x: 0, y: 0, scale: 0.95 };
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const sourceX = sourceRect.left + sourceRect.width / 2;
    const sourceY = sourceRect.top + sourceRect.height / 2;
    
    return {
      x: sourceX - centerX,
      y: sourceY - centerY,
      scale: Math.min(sourceRect.width / 800, sourceRect.height / 600, 0.3)
    };
  };

  const initial = getInitialPosition();

  return (
    <AnimatePresence mode="wait">
      {imagePopup.isOpen && (
        <>
          {/* Dark overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeImagePopup();
            }}
          />

          {/* Image container with 3D throw animation */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-8 pointer-events-none perspective-container">
            <motion.div
              initial={{
                x: initial.x,
                y: initial.y,
                scale: initial.scale,
                rotateY: 0,
                rotateX: 0,
              }}
              animate={{
                x: 0,
                y: 0,
                scale: 1,
                rotateY: [0, 180, 360],
                rotateX: [0, 10, 0],
              }}
              exit={{
                x: initial.x,
                y: initial.y,
                scale: initial.scale,
                rotateY: [360, 180, 0],
                rotateX: [0, -10, 0],
              }}
              transition={{
                duration: 0.8,
                ease: [0.43, 0.13, 0.23, 0.96],
                rotateY: {
                  duration: 0.8,
                  ease: "easeInOut"
                },
                rotateX: {
                  duration: 0.8,
                  ease: "easeInOut"
                }
              }}
              className="relative max-w-6xl max-h-[85vh] pointer-events-auto will-change-transform gpu-accelerated"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Close button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-white/20 z-10"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  closeImagePopup();
                }}
              >
                <X className="h-6 w-6" />
              </Button>

              {/* Main image */}
              <motion.img
                ref={imageRef}
                src={imagePopup.imageSrc}
                alt={imagePopup.imageAlt}
                className="w-full h-full object-contain rounded-sm shadow-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Caption */}
              {imagePopup.imageCaption && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="absolute -bottom-16 left-0 right-0 text-white text-center"
                >
                  <p className="text-sm font-light tracking-wide">{imagePopup.imageCaption}</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
