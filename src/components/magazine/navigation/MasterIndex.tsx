import { AnimatePresence, motion } from 'framer-motion';
import { X, BookOpen } from 'lucide-react';
import { useMemo } from 'react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { magazinePages } from '@/data/magazine-pages';
import { MagazinePage } from '@/types/magazine';

interface MasterIndexProps {
  onPageSelect: (pageId: number) => void;
}

const getPageLabel = (page: MagazinePage) => {
  const content = page.content as Record<string, unknown>;

  if (page.type === 'cover') {
    return String(content.title || 'Cover Page');
  }

  if (page.type === 'back-cover') {
    return 'Back Cover';
  }

  if (page.type === 'section-intro' || page.type === 'gallery' || page.type === 'image-showcase') {
    return String(content.title || `Page ${page.id}`);
  }

  if (page.type === 'article') {
    return String(content.headline || `Article Page ${page.id}`);
  }

  return String(content.title || content.headline || `Page ${page.id}`);
};

export const MasterIndex = ({ onPageSelect }: MasterIndexProps) => {
  const { isIndexOpen, closeIndex } = useMagazineStore();

  const indexItems = useMemo(() => {
    return magazinePages
      .map((page) => ({
        id: page.id,
        title: getPageLabel(page),
        type: page.type,
      }))
      .filter((item) => Boolean(item.title));
  }, []);

  const handleClick = (pageId: number) => {
    onPageSelect(pageId - 1);
    closeIndex();
  };

  return (
    <AnimatePresence>
      {isIndexOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={closeIndex}
          />

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fixed inset-x-4 top-12 bottom-12 md:inset-x-24 md:top-16 md:bottom-16 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden z-50"
          >
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900">
              <div className="flex items-center gap-3">
                <BookOpen className="h-6 w-6 text-accent" />
                <div>
                  <h2 className="text-2xl font-semibold">Master Index</h2>
                  <p className="text-sm text-muted-foreground">Tap any entry to jump directly to the page.</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={closeIndex} aria-label="Close master index">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <ScrollArea className="h-full">
              <div className="p-6 space-y-4">
                {indexItems.map((item) => (
                  <motion.button
                    key={item.id}
                    whileHover={{ x: 4 }}
                    className="w-full text-left rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-5 hover:border-accent hover:bg-accent/5 transition-colors"
                    onClick={() => handleClick(item.id)}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100">{item.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">Page {item.id}</p>
                      </div>
                      <span className="inline-flex h-9 min-w-[3rem] items-center justify-center rounded-full bg-accent/10 text-accent text-sm font-semibold">
                        Go
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
