/**
 * TableOfContents Component
 * 
 * Slide-out navigation panel with:
 * - List of all pages
 * - Click to jump to page
 * - Fixed left-side panel
 * - Current page indicator
 */

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, X, BookOpen, FileText } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useState, useEffect, useMemo } from 'react';
import { PdfTocEntry } from '@/types/pdfManifest';

interface TableOfContentsProps {
  onPageSelect: (pageId: number) => void;
  fallbackToc: PdfTocEntry[];
  magazineTitle?: string;
}

interface OutlineNode {
  title: string;
  bold: boolean;
  italic: boolean;
  color: Uint8ClampedArray;
  dest: string | unknown[] | null;
  url: string | null;
  items: OutlineNode[];
  pageIndex?: number; // Added after processing
}

interface PDFOutlineItem {
  title: string;
  bold: boolean;
  italic: boolean;
  color: Uint8ClampedArray;
  dest: string | unknown[] | null;
  url: string | null;
  items: PDFOutlineItem[];
}

export const TableOfContents = ({ onPageSelect, fallbackToc, magazineTitle }: TableOfContentsProps) => {
  const { isTOCOpen, closeTOC, currentPage, pdfOutline, pdfDocument } = useMagazineStore();
  const [processedOutline, setProcessedOutline] = useState<OutlineNode[]>([]);

  // Process outline to resolve page numbers
  useEffect(() => {
    const processItems = async (items: PDFOutlineItem[]): Promise<OutlineNode[]> => {
      if (!items || !pdfDocument) return [];
      
      const processed: OutlineNode[] = [];
      for (const item of items) {
        let pageIndex = -1;
        if (item.dest) {
          try {
            const dest = typeof item.dest === 'string' 
              ? await pdfDocument.getDestination(item.dest) 
              : item.dest;
              
            if (dest) {
              const ref = (dest as unknown[])[0];
              const pageIndexResult = await pdfDocument.getPageIndex(ref);
              pageIndex = pageIndexResult;
            }
          } catch (e) {
            console.warn("Could not resolve TOC destination", e);
          }
        }

        processed.push({
          ...item,
          pageIndex,
          items: await processItems(item.items)
        });
      }
      return processed;
    };

    if (isTOCOpen && fallbackToc.length === 0 && pdfOutline.length > 0 && pdfDocument) {
      // @ts-expect-error - pdfOutline type is complex from pdfjs
      processItems(pdfOutline as PDFOutlineItem[]).then(setProcessedOutline);
    }
  }, [isTOCOpen, fallbackToc.length, pdfOutline, pdfDocument]);

  const handlePageClick = (pageId: number) => {
    if (pageId >= 0) {
      onPageSelect(pageId);
    }
  };

  const renderOutlineItem = (item: OutlineNode, level = 0) => {
    const isActive = item.pageIndex === currentPage;
    const isSection = level === 0 && item.items.length > 0;

    return (
      <div key={item.title + level} className="w-full">
        <motion.button
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          whileTap={{ scale: 0.995 }}
          onClick={() => handlePageClick(item.pageIndex ?? -1)}
          className={`group relative grid w-full grid-cols-[1fr_auto] items-start gap-3 rounded-md px-3 py-2.5 text-left outline-none transition-all focus-visible:ring-2 focus-visible:ring-accent/40 ${
            isActive
              ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950'
              : 'text-slate-800 hover:bg-slate-100 active:bg-slate-200 dark:text-slate-100 dark:hover:bg-slate-800 dark:active:bg-slate-700'
          } ${isSection ? 'mt-3 font-semibold' : 'font-normal'}`}
          style={{ paddingLeft: `${12 + level * 18}px` }}
          disabled={item.pageIndex === -1}
        >
          {isActive && (
            <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r bg-accent" />
          )}
          <div className="flex min-w-0 items-start gap-2">
            {level > 0 ? (
              <ChevronRight
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  isActive ? 'text-white/70 dark:text-slate-950/70' : 'text-slate-400 dark:text-slate-500'
                }`}
              />
            ) : (
              <FileText
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  isSection
                    ? isActive
                      ? 'text-white/80 dark:text-slate-950/80'
                      : 'text-accent'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              />
            )}
            <div
              className={`min-w-0 whitespace-normal break-words text-sm leading-snug ${
                isSection ? 'text-[13px] uppercase' : ''
              }`}
              title={item.title}
            >
              {item.title}
            </div>
          </div>
          {item.pageIndex !== undefined && item.pageIndex !== -1 && (
            <div
              className={`min-w-9 rounded-md border px-1.5 py-0.5 text-center font-mono text-xs transition-colors ${
                isActive
                  ? 'border-white/25 bg-white/15 text-white dark:border-slate-950/20 dark:bg-slate-950/10 dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-500 group-hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {item.pageIndex + 1}
            </div>
          )}
        </motion.button>
        {item.items.length > 0 && (
          <div className="ml-5 border-l border-slate-200 pl-2 dark:border-slate-800">
            {item.items.map(subItem => renderOutlineItem(subItem, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const fallbackOutline = useMemo(() => {
    const mapTocEntry = (entry: PdfTocEntry): OutlineNode => ({
      title: entry.title,
      bold: false,
      italic: false,
      color: new Uint8ClampedArray([0, 0, 0, 255]),
      dest: null,
      url: null,
      pageIndex: entry.page - 1,
      items: entry.children?.map(mapTocEntry) || [],
    });

    return fallbackToc.map(mapTocEntry);
  }, [fallbackToc]);

  const outlineItems = fallbackOutline.length > 0 ? fallbackOutline : processedOutline;

  return (
    <AnimatePresence>
      {isTOCOpen && (
        <>
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 left-3 right-3 top-3 z-50 flex w-auto flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20 dark:border-slate-800 dark:bg-slate-950 sm:bottom-4 sm:left-4 sm:right-auto sm:top-4 sm:w-[23rem]"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-950">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-slate-950 dark:text-white">Contents</h2>
                  {magazineTitle && (
                    <p className="max-w-56 truncate text-xs text-slate-500 dark:text-slate-400">{magazineTitle}</p>
                  )}
                  <p className="text-xs text-slate-500 dark:text-slate-400">Currently on page {currentPage + 1}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeTOC}
                aria-label="Close table of contents"
                className="text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* TOC List */}
            <ScrollArea className="min-h-0 flex-1 bg-slate-50/70 dark:bg-slate-950">
              <div className="px-3 pb-4 pt-2">
                {outlineItems.length > 0 ? (
                  outlineItems.map(item => renderOutlineItem(item))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No table of contents available for this document.</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
