/**
 * PageContainer Component
 * 
 * Generic container for magazine pages that handles:
 * - Consistent page dimensions and styling
 * - Page shadow effects
 * - Content overflow
 * - Background colors/images
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface PageContainerProps {
  children: React.ReactNode;
  backgroundColor?: string;
  backgroundImage?: string;
  className?: string;
  pageNumber?: number;
}

export const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  ({ children, backgroundColor, backgroundImage, className, pageNumber }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full h-full overflow-hidden bg-magazine-page page-shadow",
          "flex flex-col",
          className
        )}
        style={{
          backgroundColor: backgroundColor,
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {children}
        
        {/* Page number */}
        {pageNumber !== undefined && pageNumber > 0 && (
          <div className="absolute bottom-4 right-4 text-xs text-muted-foreground font-medium">
            {pageNumber}
          </div>
        )}
      </div>
    );
  }
);

PageContainer.displayName = 'PageContainer';
