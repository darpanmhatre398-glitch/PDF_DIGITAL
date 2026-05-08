/**
 * MagazineControls Component
 * 
 * Navigation and control buttons for the magazine:
 * - Previous/Next page arrows
 * - Table of Contents button
 * - Progress indicator
 * - Page counter
 */

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Volume2, VolumeX, Grid3x3, Bookmark, Sun, Moon, FileText, Search, List, TrendingUp, StickyNote, Share2 } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useIsMobile } from '@/hooks/use-mobile';

interface MagazineControlsProps {
  onPrevPage: () => void;
  onNextPage: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

export const MagazineControls: React.FC<MagazineControlsProps> = ({ onPrevPage, onNextPage, canGoPrev, canGoNext }) => {
  const {
    currentPage,
    totalPages,
    setIsNotesOpen,
    setIsStatsOpen,
    setIsShareOpen,
    setIsSearchOpen,
    isThumbnailsOpen,
    toggleThumbnails,
    isSoundMuted,
    toggleSound,
    themeMode,
    setThemeMode,
    toggleBookmark,
    isBookmarked,
  } = useMagazineStore();

  const isMobile = useIsMobile();

  const safeTotalPages = Number(totalPages) || 1;
  const safeCurrentPage = Number(currentPage) || 0;
  const progress = Math.max(0, Math.min(100, Math.round(((safeCurrentPage + 1) / safeTotalPages) * 100)));

  const isCurrentPageBookmarked = isBookmarked ? isBookmarked(safeCurrentPage) : false;
  const handleBookmarkToggle = () => toggleBookmark?.(safeCurrentPage);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`fixed z-40 ${
        isMobile
          ? 'bottom-0 left-0 right-0 w-full p-3'
          : 'right-6 top-1/2 -translate-y-1/2'
      }`}
    >
      <div
        className={`border border-neutral-200 bg-white/95 shadow-2xl shadow-slate-950/15 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/95 ${
          isMobile
            ? 'mx-auto flex w-full max-w-full flex-row items-center gap-1.5 overflow-x-auto rounded-xl p-2'
            : 'flex flex-col items-center gap-2 rounded-xl p-2'
        }`}
      >
        {/* Page counter (top) and Progress vertical - Hidden on Mobile */}
        {!isMobile && (
          <>
            <div className="text-sm font-medium text-center text-neutral-800 dark:text-neutral-100">
              {safeCurrentPage + 1}
              <span className="text-xs text-neutral-500 block">/ {safeTotalPages}</span>
            </div>

            <div className="w-3 h-40 bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-full overflow-hidden relative">
              <motion.div
                className="w-full bg-[#059669] origin-bottom"
                initial={{ height: 0 }}
                animate={{ height: `${progress}%` }}
                transition={{ duration: 0.3 }}
                style={{ position: 'absolute', bottom: 0 }}
              />
            </div>
          </>
        )}

        {/* Prev / Next Page */}
        <div className="flex shrink-0 flex-row gap-1.5 md:flex-col">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrevPage}
            disabled={!canGoPrev}
            className="rounded-full hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] text-gray-700 dark:text-gray-200 transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onNextPage}
            disabled={!canGoNext}
            className="rounded-full hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] text-gray-700 dark:text-gray-200 transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Separator for clarity on mobile */}
        {isMobile && <div className="hidden h-8 w-px shrink-0 bg-neutral-200 dark:bg-neutral-700 sm:block" />}
        
        {/* Main Controls Group (Search, TOC, Thumbnails, Bookmark, Sound, Theme) */}
        <div className="flex shrink-0 flex-row gap-1.5 md:flex-col">
          {/* Search */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSearchOpen(true)}
            className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors"
            aria-label="Search"
            title="Search (Ctrl+K)"
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* TOC */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => useMagazineStore.getState().toggleTOC()}
            className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors"
            aria-label="Table of contents"
            title="Table of contents"
          >
            <List className="h-5 w-5" />
          </Button>

          {/* Thumbnails */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleThumbnails?.()}
            className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors"
            aria-label="Page thumbnails"
            title="View all page thumbnails"
          >
            <Grid3x3 className="h-5 w-5" />
          </Button>
          
          {/* Bookmark */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmarkToggle}
            className={`hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors ${isCurrentPageBookmarked ? 'text-[#059669] dark:text-[#34d399]' : 'text-gray-700 dark:text-gray-200'}`}
            aria-label={isCurrentPageBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            title={isCurrentPageBookmarked ? 'Remove bookmark (Ctrl+B)' : 'Add bookmark (Ctrl+B)'}
          >
            <Bookmark className={`h-5 w-5 ${isCurrentPageBookmarked ? 'fill-current' : ''}`} />
          </Button>

          {/* Sound */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSound?.()}
            className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors"
            aria-label={isSoundMuted ? 'Unmute sound' : 'Mute sound'}
            title={isSoundMuted ? 'Unmute page flip sound' : 'Mute page flip sound'}
          >
            {isSoundMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Theme (keep separate for dropdown) */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors"
              title="Change Theme"
            >
              {themeMode === 'light' && <Sun className="h-5 w-5" />}
              {themeMode === 'dark' && <Moon className="h-5 w-5" />}
              {themeMode === 'sepia' && <FileText className="h-5 w-5" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-neutral-200 dark:border-neutral-700">
            <DropdownMenuItem 
              onClick={() => setThemeMode('light')}
              className="text-neutral-800 dark:text-neutral-100 focus:bg-[#ecfdf5] focus:text-[#059669] dark:focus:bg-[#064e3b] dark:focus:text-[#34d399] cursor-pointer"
            >
              <Sun className="h-4 w-4 mr-2" />
              Light Mode
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setThemeMode('dark')}
              className="text-neutral-800 dark:text-neutral-100 focus:bg-[#ecfdf5] focus:text-[#059669] dark:focus:bg-[#064e3b] dark:focus:text-[#34d399] cursor-pointer"
            >
              <Moon className="h-4 w-4 mr-2" />
              Dark Mode
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => setThemeMode('sepia')}
              className="text-neutral-800 dark:text-neutral-100 focus:bg-[#ecfdf5] focus:text-[#059669] dark:focus:bg-[#064e3b] dark:focus:text-[#34d399] cursor-pointer"
            >
              <FileText className="h-4 w-4 mr-2" />
              Sepia Mode
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notes / Stats / Share / Fullscreen compacted */}
        <div className="flex shrink-0 flex-row gap-1.5 md:flex-col">
          <Button variant="ghost" size="icon" onClick={() => setIsNotesOpen(true)} title="Notes" className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors">
            <StickyNote className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsStatsOpen(true)} title="Stats" className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors">
            <TrendingUp className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsShareOpen(true)} title="Share" className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors">
            <Share2 className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => useMagazineStore.getState().toggleFullscreen()} title="Fullscreen" className="text-gray-700 dark:text-gray-200 hover:bg-[#ecfdf5] hover:text-[#059669] dark:hover:bg-[#064e3b] dark:hover:text-[#34d399] transition-colors">
            <Maximize2 className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
