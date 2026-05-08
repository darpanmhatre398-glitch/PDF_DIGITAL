/**
 * ReadingStats Component
 * 
 * Displays reading statistics including:
 * - Pages read
 * - Total reading time
 * - Reading progress
 * - Reading history
 */

import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Clock, TrendingUp, History, Trash2 } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { magazinePages } from '@/data/magazine-pages';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

export const ReadingStats = () => {
  const {
    isStatsOpen,
    setIsStatsOpen,
    readingStats,
    readingHistory,
    totalPages,
    clearHistory,
    resetReadingStats,
  } = useMagazineStore();

  const pagesReadCount = readingStats.pagesRead.size;
  const progressPercentage = totalPages > 0 ? (pagesReadCount / totalPages) * 100 : 0;
  
  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    }
    return `${minutes}m`;
  };

  const getPageTitle = (pageId: number) => {
    const page = magazinePages.find(p => p.id === pageId);
    if (!page) return `Page ${pageId + 1}`;
    
    if (page.type === 'article') {
      return (page.content as { headline?: string }).headline || `Page ${pageId + 1}`;
    }
    if (page.type === 'gallery') {
      return (page.content as { title?: string }).title || `Page ${pageId + 1}`;
    }
    if (page.type === 'section-intro' || page.type === 'cover') {
      return (page.content as { title?: string }).title || `Page ${pageId + 1}`;
    }
    return `Page ${pageId + 1}`;
  };

  const handleClearHistory = () => {
    clearHistory();
    toast.success('Reading history cleared');
  };

  const handleResetStats = () => {
    resetReadingStats();
    toast.success('Reading statistics reset');
  };

  return (
    <AnimatePresence>
      {isStatsOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsStatsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] bg-card border-2 border-border rounded-lg shadow-2xl z-50 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold">Reading Statistics</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsStatsOpen(false)}
                className="rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Content */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg border border-border bg-muted/30"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="h-4 w-4 text-accent" />
                      <span className="text-sm text-muted-foreground">Pages Read</span>
                    </div>
                    <div className="text-2xl font-bold">{pagesReadCount} / {totalPages}</div>
                    <Progress value={progressPercentage} className="mt-2 h-2" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-4 rounded-lg border border-border bg-muted/30"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-accent" />
                      <span className="text-sm text-muted-foreground">Time Spent</span>
                    </div>
                    <div className="text-2xl font-bold">{formatTime(readingStats.totalTimeSpent)}</div>
                    <div className="text-xs text-muted-foreground mt-1">Total reading time</div>
                  </motion.div>
                </div>

                {/* Reading History */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <History className="h-4 w-4 text-accent" />
                      <h3 className="font-semibold">Recent Pages</h3>
                    </div>
                    {readingHistory.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearHistory}
                        className="text-xs"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Clear
                      </Button>
                    )}
                  </div>

                  {readingHistory.length > 0 ? (
                    <div className="space-y-2">
                      {readingHistory.slice(0, 10).map((pageId, index) => (
                        <motion.div
                          key={pageId}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="p-3 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-xs font-semibold text-accent">
                                {pageId + 1}
                              </div>
                              <div>
                                <div className="font-medium text-sm">{getPageTitle(pageId)}</div>
                                <div className="text-xs text-muted-foreground">Page {pageId + 1}</div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <History className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No reading history yet</p>
                      <p className="text-sm mt-1">Start reading to see your history</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handleResetStats}
                    className="w-full"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Reset All Statistics
                  </Button>
                </div>
              </div>
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

