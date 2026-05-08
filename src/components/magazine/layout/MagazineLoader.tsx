/**
 * MagazineLoader Component
 * 
 * Displays an elegant loading animation while magazine initializes
 * Features:
 * - Animated magazine cover opening
 * - Progress indicator
 * - Smooth fade out
 */

import { motion } from 'framer-motion';
import { BookOpen, Loader2 } from 'lucide-react';

export const MagazineLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-magazine-bg flex items-center justify-center z-50"
    >
      <div className="text-center">
        {/* Animated Book Icon */}
        <motion.div
          animate={{
            rotateY: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-8 flex justify-center"
        >
          <div className="w-24 h-24 rounded-full gradient-accent flex items-center justify-center shadow-2xl">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Loading Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-magazine-text mb-4"
        >
          Loading Disha Magazine
        </motion.h2>

        {/* Loading Spinner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center items-center gap-2 text-muted-foreground"
        >
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Preparing your interactive reading experience...</span>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ duration: 1.5, delay: 0.7 }}
          className="mt-8 mx-auto h-1 bg-accent rounded-full"
        />
      </div>
    </motion.div>
  );
};
