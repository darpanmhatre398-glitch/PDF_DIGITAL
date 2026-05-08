/**
 * ArticlePage Component
 * 
 * Main article layout with:
 * - Headline and subheadline
 * - Author and date byline
 * - Body text in readable columns
 * - Pull quotes for emphasis
 * - Clickable images with popup
 */

import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { PageContainer } from '../layout/PageContainer';
import { ArticleContent } from '@/types/magazine';
import { useMagazineStore } from '@/store/magazineStore';
import { toast } from 'sonner';
import { HyperlinkText } from '../interactive/HyperlinkText';

interface ArticlePageProps {
  content: ArticleContent;
}

export const ArticlePage = ({ content }: ArticlePageProps) => {
  const openImagePopup = useMagazineStore((state) => state.openImagePopup);
  
  // Calculate reading time (average 200 words per minute)
  const calculateReadingTime = () => {
    const totalWords = content.body.join(' ').split(/\s+/).length;
    const minutes = Math.ceil(totalWords / 200);
    return minutes;
  };
  
  const readingTime = calculateReadingTime();

  return (
    <PageContainer>
      <div className="flex flex-col h-full px-8 py-6">
          {/* Article header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 flex-shrink-0"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-magazine-text mb-2 leading-tight">
              {content.headline}
            </h1>
            
            {content.subheadline && (
              <h2 className="text-base text-muted-foreground mb-2 font-body">
                {content.subheadline}
              </h2>
            )}
            
            {(content.author || content.date || readingTime) && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground border-t border-border pt-2">
                {content.author && <span className="font-medium">By {content.author}</span>}
                {content.date && <span>•</span>}
                {content.date && <span>{content.date}</span>}
                {readingTime > 0 && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-sm">
                      <Clock className="h-4 w-4" />
                      {readingTime} min read
                    </span>
                  </>
                )}
              </div>
            )}
          </motion.div>

          {/* Article body */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-1.5 text-magazine-text leading-relaxed mb-2"
          >
            {content.body.map((paragraph, index) => (
              <p key={index} className="text-base md:text-lg leading-relaxed">
                {content.hyperlinks ? (
                  <HyperlinkText text={paragraph} linkMap={content.hyperlinks} />
                ) : (
                  paragraph
                )}
              </p>
            ))}
          </motion.div>

          {/* Pull quote - Interactive */}
          {content.pullQuote && (
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="my-4 p-4 pl-6 pull-quote-interactive bg-accent/5 rounded-lg border-l-4 border-accent italic text-lg text-magazine-text"
              onClick={() => {
                navigator.clipboard.writeText(content.pullQuote || '');
                toast.success('Quote copied to clipboard!', {
                  description: 'You can now paste it anywhere',
                  duration: 2000,
                });
              }}
              title="Click to copy quote"
            >
              "{content.pullQuote}"
            </motion.blockquote>
          )}

          {/* Article images */}
          {content.images && content.images.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 grid gap-3"
            >
              {content.images.map((image, index) => (
                <div
                  key={index}
                  className="cursor-pointer group relative"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.nativeEvent.stopImmediatePropagation();
                    openImagePopup(image.src, image.alt, image.caption, e.currentTarget as HTMLElement);
                  }}
                >
                  <div className="relative overflow-hidden rounded-lg shadow-lg group-hover:shadow-2xl transition-all" style={{height: '220px'}}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Subtle overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                    {image.caption && (
                    <p className="text-sm text-muted-foreground mt-2 group-hover:text-foreground transition-colors italic">
                      {image.caption}
                    </p>
                  )}
                </div>
              ))}
            </motion.div>
          )}
      </div>
    </PageContainer>
  );
};
