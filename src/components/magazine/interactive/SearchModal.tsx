/**
 * SearchModal Component
 * 
 * Full-text search functionality for the magazine.
 * Allows users to search across all article content, headlines, and captions.
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, FileText, ArrowRight } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';

export const SearchModal = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    clearSearch,
    isSearchOpen,
    setIsSearchOpen,
    pdfTextContent, // Get extracted text from store
  } = useMagazineStore();
  
  const setCurrentPage = useMagazineStore((state) => state.setCurrentPage);
  const [localQuery, setLocalQuery] = useState('');

  // Search through extracted PDF text
  const searchResults = useMemo(() => {
    if (!localQuery.trim() || !pdfTextContent.length) return [];

    const query = localQuery.toLowerCase().trim();
    const results: Array<{
      pageId: number;
      pageTitle: string;
      matches: Array<{ text: string; index: number }>;
    }> = [];

    pdfTextContent.forEach((page) => {
      const textLower = page.text.toLowerCase();
      if (textLower.includes(query)) {
        const matches: Array<{ text: string; index: number }> = [];
        let startIndex = 0;
        let index = textLower.indexOf(query, startIndex);

        // Find all occurrences (limit to 2 for performance)
        while (index !== -1 && matches.length < 2) {
          const start = Math.max(0, index - 50);
          const end = Math.min(page.text.length, index + query.length + 50);
          const snippet = page.text.substring(start, end);
          
          matches.push({
            text: snippet,
            index: index - start,
          });
          
          startIndex = index + query.length;
          index = textLower.indexOf(query, startIndex);
        }

        if (matches.length > 0) {
          results.push({
            pageId: page.pageIndex,
            pageTitle: `Page ${page.pageIndex + 1}`,
            matches,
          });
        }
      }
    });

    return results;
  }, [localQuery, pdfTextContent]);

  const handleSearch = (query: string) => {
    setLocalQuery(query);
    setSearchQuery(query);
  };

  const handleResultClick = (pageId: number) => {
    setCurrentPage(pageId);
    setIsSearchOpen(false);
    setLocalQuery('');
    setSearchQuery('');
    toast.success(`Navigating to page ${pageId + 1}`);
    // Trigger custom event for specific page navigation if needed by other components
    window.dispatchEvent(new CustomEvent('magazine-navigate', { detail: { pageId } }));
  };

  const handleClose = useCallback(() => {
    setIsSearchOpen(false);
    setLocalQuery('');
    clearSearch();
  }, [setIsSearchOpen, clearSearch]);

  // Keyboard shortcut: Ctrl/Cmd + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen, handleClose]);

  const highlightText = (text: string, query: string, matchIndex: number) => {
    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    // matchIndex is relative to the snippet start
    const highlightStart = matchIndex; 
    const highlightEnd = highlightStart + query.length;

    // Simple safety check
    if (highlightStart < 0 || highlightEnd > text.length) return text;

    return (
      <span className="text-sm text-muted-foreground">
        ...
        {text.substring(0, highlightStart)}
        <mark className="bg-accent/30 text-accent-foreground font-medium px-0.5 rounded">
          {text.substring(highlightStart, highlightEnd)}
        </mark>
        {text.substring(highlightEnd)}
        ...
      </span>
    );
  };
  
  // ... render ... (Rest of the component structure remains similar, just using new data)


  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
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
            <div className="flex items-center gap-3 p-4 border-b border-border">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles, headlines, captions..."
                value={localQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="flex-1 border-0 focus-visible:ring-0 text-lg"
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Results */}
            <ScrollArea className="flex-1 p-4">
              {localQuery.trim() ? (
                searchResults.length > 0 ? (
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground mb-2">
                      Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                    </div>
                    {searchResults.map((result) => (
                      <motion.button
                        key={result.pageId}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => handleResultClick(result.pageId)}
                        className="w-full text-left p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-all group"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <FileText className="h-4 w-4 text-accent flex-shrink-0" />
                              <h3 className="font-semibold text-base group-hover:text-accent transition-colors truncate">
                                {result.pageTitle}
                              </h3>
                              <span className="text-xs text-muted-foreground">Page {result.pageId + 1}</span>
                            </div>
                            <div className="space-y-1">
                              {result.matches.slice(0, 2).map((match, idx) => (
                                <div key={idx} className="text-sm">
                                  {highlightText(match.text, localQuery, match.index)}
                                </div>
                              ))}
                            </div>
                          </div>
                          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Search className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                    <p className="text-muted-foreground">No results found for &quot;{localQuery}&quot;</p>
                    <p className="text-sm text-muted-foreground mt-2">Try different keywords</p>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Search className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                  <p className="text-muted-foreground">Search across all magazine content</p>
                  <p className="text-sm text-muted-foreground mt-2">Type to start searching...</p>
                </div>
              )}
            </ScrollArea>

            {/* Footer */}
            <div className="p-3 border-t border-border bg-muted/30">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span>Press <kbd className="px-1.5 py-0.5 bg-background border border-border rounded">Esc</kbd> to close</span>
                </div>
                <span>Press <kbd className="px-1.5 py-0.5 bg-background border border-border rounded">Ctrl+K</kbd> to search</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

