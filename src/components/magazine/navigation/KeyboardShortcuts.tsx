/**
 * KeyboardShortcuts Component
 * 
 * Shows keyboard shortcut hints for magazine navigation
 */

import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export const KeyboardShortcuts = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Show hint after 3 seconds if not dismissed before
    const timer = setTimeout(() => {
      if (!localStorage.getItem('keyboard-shortcuts-seen')) {
        setShouldShow(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === '?' && (e.shiftKey || e.key === '?')) {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  const shortcuts = [
    { keys: ['←', '→'], description: 'Navigate pages' },
    { keys: ['Space'], description: 'Next page' },
    { keys: ['Home'], description: 'First page' },
    { keys: ['End'], description: 'Last page' },
    { keys: ['Ctrl', 'B'], description: 'Toggle bookmark' },
    { keys: ['Ctrl', 'K'], description: 'Open search' },
    { keys: ['Esc'], description: 'Close overlays' },
    { keys: ['?'], description: 'Show this help' },
  ];

  const handleDismissHint = () => {
    setShouldShow(false);
    localStorage.setItem('keyboard-shortcuts-seen', 'true');
  };

  return (
    <>
      {/* Floating hint */}
      <AnimatePresence>
        {shouldShow && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-8 bg-card border border-border shadow-xl rounded-lg p-4 max-w-xs z-30"
          >
            <div className="flex items-start gap-3">
              <Keyboard className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium mb-1">Keyboard Shortcuts</p>
                <p className="text-xs text-muted-foreground">
                  Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">?</kbd> to see all shortcuts
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 -mt-1 -mr-1"
                onClick={handleDismissHint}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full shortcuts modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card border border-border shadow-2xl rounded-lg p-6 w-full max-w-md z-50"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Keyboard className="h-6 w-6 text-accent" />
                  <h2 className="text-xl font-bold">Keyboard Shortcuts</h2>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-3">
                {shortcuts.map((shortcut, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <span className="text-sm text-muted-foreground">{shortcut.description}</span>
                    <div className="flex gap-2">
                      {shortcut.keys.map((key, i) => (
                        <kbd
                          key={i}
                          className="px-3 py-1.5 bg-muted rounded text-sm font-mono font-semibold border border-border shadow-sm"
                        >
                          {key}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground text-center mt-6">
                Press <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Esc</kbd> to close
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
