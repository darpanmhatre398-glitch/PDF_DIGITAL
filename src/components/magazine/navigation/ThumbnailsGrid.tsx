/**
 * ThumbnailsGrid Component
 * 
 * Shows a grid view of all magazine pages for quick navigation
 * Features:
 * - Visual preview of each page
 * - Click to navigate
 * - Current page highlight
 * - Hover animations
 */

import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEffect, useRef, useState } from 'react';
import { PDFPage } from '../pdf/PDFPage';

interface ThumbnailsGridProps {
  onPageSelect: (pageId: number) => void;
}

export const ThumbnailsGrid = ({ onPageSelect }: ThumbnailsGridProps) => {
  const { isThumbnailsOpen, toggleThumbnails, currentPage, pdfDocument, totalPages } = useMagazineStore();

  const handlePageClick = (pageId: number) => {
    onPageSelect(pageId);
    toggleThumbnails();
  };

  // Lazy load implementation: simpler to just rely on PDFPage's internal useEffect
  // which renders only when mounted. The Grid renders all items but standard browser 
  // resource management + PDF.js caching usually handles typical magazine sizes okay.
  // For very large docs, we'd need 'react-window'.

  return (
    <AnimatePresence>
      {isThumbnailsOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-40"
            onClick={toggleThumbnails}
          />

          {/* Thumbnails Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-8 bg-card border border-border shadow-2xl z-50 rounded-lg overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border bg-muted/50">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-bold">All Pages</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={toggleThumbnails}>
                <X className="h-6 w-6" />
              </Button>
            </div>

            {/* Thumbnails Grid */}
            <ScrollArea className="h-[calc(100%-80px)]">
              <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {Array.from({ length: totalPages }, (_, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.03, 0.5) }} // Cap delay
                    onClick={() => handlePageClick(index)}
                    className={`cursor-pointer group relative ${
                      currentPage === index ? 'ring-4 ring-accent rounded-lg' : ''
                    }`}
                  >
                    {/* Thumbnail Container */}
                    <div className="aspect-[1/1.414] bg-magazine-page border-2 border-border rounded-lg overflow-hidden shadow-lg transition-all group-hover:shadow-2xl group-hover:scale-105 relative">
                      {/* Actual PDF Render */}
                      {pdfDocument && (
                         <PDFPage 
                           pageNumber={index + 1} 
                           pdfDocument={pdfDocument} 
                         />
                      )}
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 z-10">
                        <div className="bg-white/90 px-4 py-2 rounded-full text-sm font-medium">
                          Jump to page
                        </div>
                      </div>
                    </div>
                    
                    {/* Page Number */}
                    <div className="text-center mt-2 text-sm font-medium text-muted-foreground">
                      Page {index + 1}
                    </div>
                    
                    {/* Current Page Indicator */}
                    {currentPage === index && (
                      <motion.div
                        layoutId="currentPage"
                        className="absolute -inset-1 bg-accent/20 rounded-lg -z-10"
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
