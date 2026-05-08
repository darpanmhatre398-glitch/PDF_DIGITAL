/**
 * Magazine Page
 * 
 * Main page that renders the complete magazine experience.
 * This is the entry point for the digital magazine.
 */

import { useEffect } from 'react';
import { MagazineLayout } from '@/components/magazine/layout/MagazineLayout';

const Magazine = () => {
  // Set page title and prevent body scroll
  useEffect(() => {
    document.title = 'DISHA Magazine Vol 26 | May 2026';
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden bg-neutral-900">
      <MagazineLayout />
    </div>
  );
};

export default Magazine;
