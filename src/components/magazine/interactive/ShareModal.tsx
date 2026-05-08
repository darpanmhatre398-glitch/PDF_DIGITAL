/**
 * ShareModal Component
 * 
 * Allows users to share the magazine or specific pages via:
 * - Copy link
 * - Social media sharing
 * - Email
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link2, Twitter, Facebook, Mail, Copy, Check } from 'lucide-react';
import { useMagazineStore } from '@/store/magazineStore';
import { magazinePages } from '@/data/magazine-pages';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export const ShareModal = () => {
  const {
    isShareOpen,
    setIsShareOpen,
    currentPage,
  } = useMagazineStore();

  const [copied, setCopied] = useState(false);

  const getPageTitle = (pageId: number) => {
    const page = magazinePages.find(p => p.id === pageId);
    if (!page) return 'DISHA Magazine';
    
    if (page.type === 'article') {
      return (page.content as { headline?: string }).headline || 'DISHA Magazine';
    }
    if (page.type === 'gallery') {
      return (page.content as { title?: string }).title || 'DISHA Magazine';
    }
    if (page.type === 'section-intro' || page.type === 'cover') {
      return (page.content as { title?: string }).title || 'DISHA Magazine';
    }
    return 'DISHA Magazine';
  };

  const getShareUrl = () => {
    const baseUrl = window.location.origin;
    if (currentPage === 0) {
      return `${baseUrl}/magazine`;
    }
    return `${baseUrl}/magazine?page=${currentPage + 1}`;
  };

  const getShareText = () => {
    const pageTitle = getPageTitle(currentPage);
    if (currentPage === 0) {
      return 'Discover DISHA Magazine Vol 26, May 2026 — AI & You and more.';
    }
    return `Check out "${pageTitle}" in DISHA Magazine Vol 26 | May 2026`;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };

  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(getShareText())}&url=${encodeURIComponent(getShareUrl())}`;
    window.open(url, '_blank', 'width=550,height=420');
    setIsShareOpen(false);
  };

  const handleFacebookShare = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}`;
    window.open(url, '_blank', 'width=550,height=420');
    setIsShareOpen(false);
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent(getPageTitle(currentPage));
    const body = encodeURIComponent(`${getShareText()}\n\n${getShareUrl()}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setIsShareOpen(false);
  };

  return (
    <AnimatePresence>
      {isShareOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsShareOpen(false)}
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
              <h2 className="text-xl font-bold">Share</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsShareOpen(false)}
                className="rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="text-sm text-muted-foreground">
                {currentPage === 0 ? 'Share the magazine' : `Share: ${getPageTitle(currentPage)}`}
              </div>

              {/* Share URL */}
              <div className="flex items-center gap-2 p-3 rounded-lg border border-border bg-muted/30">
                <input
                  type="text"
                  value={getShareUrl()}
                  readOnly
                  className="flex-1 bg-transparent border-0 text-sm focus:outline-none"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopyLink}
                  className="flex-shrink-0"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Share buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={handleTwitterShare}
                  className="flex items-center gap-2"
                >
                  <Twitter className="h-4 w-4" />
                  Twitter
                </Button>

                <Button
                  variant="outline"
                  onClick={handleFacebookShare}
                  className="flex items-center gap-2"
                >
                  <Facebook className="h-4 w-4" />
                  Facebook
                </Button>

                <Button
                  variant="outline"
                  onClick={handleEmailShare}
                  className="flex items-center gap-2 col-span-2"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

