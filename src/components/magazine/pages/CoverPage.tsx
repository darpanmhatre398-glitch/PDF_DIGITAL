/**
 * CoverPage Component
 * 
 * Renders the front cover of the magazine with:
 * - Large magazine title
 * - Issue information
 * - Cover lines (teasers)
 * - Gradient background
 */

import { motion } from 'framer-motion';
import { PageContainer } from '../layout/PageContainer';
import { CoverContent } from '@/types/magazine';

interface CoverPageProps {
  content: CoverContent;
}

export const CoverPage = ({ content }: CoverPageProps) => {
  return (
    <PageContainer className="gradient-accent relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      
      <div className="flex flex-col h-full justify-between p-8 text-white relative z-10">
        {/* Issue info */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-between items-start"
        >
          <div className="text-xs font-medium opacity-90">{content.issue}</div>
          <div className="text-xs font-medium opacity-90">{content.date}</div>
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="flex-1 flex items-center justify-center"
        >
          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none">
            {content.title}
          </h1>
        </motion.div>

        {/* Cover lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          {content.coverLines?.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="text-sm font-medium opacity-90 border-l-4 border-white pl-4"
            >
              {line}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageContainer>
  );
};
