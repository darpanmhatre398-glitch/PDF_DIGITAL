/**
 * ImagePopup Component
 * 
 * A polished modal overlay for viewing images (or page zooms) in high resolution.
 * Features:
 * - "Spinning out" entrance animation
 * - Blurred background backdrop
 * - Smooth exit animation
 */

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';

export const ImagePopup = () => {
  const { imagePopup, closeImagePopup } = useMagazineStore();
  const { isOpen, imageSrc, imageAlt, imageCaption } = imagePopup;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/60 z-[60]"
            onClick={closeImagePopup}
          />

          {/* Popup Container */}
          <div className="fixed inset-0 flex items-center justify-center z-[70] pointer-events-none p-4">
            <motion.div
              // "Spinning out" entrance animation
              initial={{ scale: 0.2, rotate: -15, opacity: 0, y: 100 }}
              animate={{ scale: 1, rotate: 0, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, rotate: 10, opacity: 0, y: 50 }}
              transition={{ 
                type: "spring",
                stiffness: 260,
                damping: 20,
                duration: 0.6 
              }}
              className="relative max-w-5xl max-h-[90vh] bg-white shadow-2xl rounded-sm overflow-hidden pointer-events-auto flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative flex-1 overflow-auto flex items-center justify-center bg-neutral-100/50 min-h-[300px]">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="max-w-full max-h-[80vh] object-contain block"
                />
              </div>
              
              {/* Footer / Caption */}
              <div className="bg-white p-4 flex items-center justify-between border-t border-gray-100">
                <div className="text-sm font-medium text-gray-700">
                  {imageCaption || imageAlt}
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={closeImagePopup}
                  className="ml-4 rounded-full hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
