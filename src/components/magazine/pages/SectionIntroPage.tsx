/**
 * SectionIntroPage Component
 * 
 * Chapter/section introduction page with:
 * - Large title with animation
 * - Subtitle
 * - Description text
 * - Minimal, impactful design
 */

import { motion } from 'framer-motion';
import { PageContainer } from '../layout/PageContainer';
import { SectionIntroContent } from '@/types/magazine';

interface SectionIntroPageProps {
  content: SectionIntroContent;
}

export const SectionIntroPage = ({ content }: SectionIntroPageProps) => {
  return (
    <PageContainer>
      <div className="flex flex-col h-full justify-center items-center p-8 text-center max-w-2xl mx-auto">
        {/* Subtitle/Chapter indicator */}
        {content.subtitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-widest text-accent font-semibold mb-3"
          >
            {content.subtitle}
          </motion.div>
        )}

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold text-magazine-text mb-4 leading-tight"
        >
          {content.title}
        </motion.h1>

        {/* Description */}
        {content.description && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed"
          >
            {content.description}
          </motion.p>
        )}

        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="h-1 bg-accent mt-6"
        />
      </div>
    </PageContainer>
  );
};
