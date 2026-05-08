/**
 * BackCoverPage Component
 * 
 * Magazine back cover with:
 * - Closing message
 * - Branding
 * - Simple, elegant design
 */

import { motion } from 'framer-motion';
import { PageContainer } from '../layout/PageContainer';
import { SectionIntroContent } from '@/types/magazine';

interface BackCoverPageProps {
  content: SectionIntroContent;
}

export const BackCoverPage = ({ content }: BackCoverPageProps) => {
  return (
    <PageContainer>
      <div className="flex flex-col h-full justify-center items-center p-12 text-center bg-gradient-to-br from-primary via-primary/90 to-secondary">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-5xl font-bold text-white font-display">
            {content.title}
          </h1>
          
          {content.subtitle && (
            <p className="text-lg text-white/90 font-medium">
              {content.subtitle}
            </p>
          )}
          
          {content.description && (
            <p className="text-base text-white/80 max-w-md mx-auto leading-relaxed">
              {content.description}
            </p>
          )}

          <div className="pt-8">
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </div>
        </motion.div>
      </div>
    </PageContainer>
  );
};
