/**
 * PageNotes Component
 * 
 * Allows users to add personal notes/annotations to any page.
 * Notes are saved in localStorage and persist across sessions.
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StickyNote, X, Save, Trash2 } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export const PageNotes = () => {
  const {
    currentPage,
    pageNotes,
    setPageNote,
    deletePageNote,
    isNotesOpen,
    setIsNotesOpen,
  } = useMagazineStore();

  const [noteText, setNoteText] = useState('');
  const currentNote = pageNotes[currentPage] || '';

  useEffect(() => {
    setNoteText(currentNote);
  }, [currentPage, currentNote]);

  const handleSave = () => {
    setPageNote(currentPage, noteText);
    toast.success('Note saved');
  };

  const handleDelete = () => {
    deletePageNote(currentPage);
    setNoteText('');
    toast.success('Note deleted');
  };

  const hasNote = Boolean(currentNote);

  return (
    <AnimatePresence>
      {isNotesOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsNotesOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border-2 border-border rounded-lg shadow-2xl z-50 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <StickyNote className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold">Page Notes</h2>
                <span className="text-sm text-muted-foreground">Page {currentPage + 1}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsNotesOpen(false)}
                className="rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              <Textarea
                placeholder="Add your notes about this page..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="min-h-[200px] resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <div className="text-xs text-muted-foreground">
                  {noteText.length} characters
                </div>
                <div className="flex gap-2">
                  {hasNote && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDelete}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  )}
                  <Button
                    size="sm"
                    onClick={handleSave}
                    disabled={noteText.trim() === currentNote}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Note
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

