/**
 * Magazine Global State Management
 * 
 * Uses Zustand for lightweight state management across the magazine application.
 * Handles:
 * - Current page tracking
 * - Image popup state
 * - Table of contents visibility
 * - Fullscreen mode
 * - Reading progress
 */

import { create } from 'zustand';

interface ImagePopupState {
  isOpen: boolean;
  imageSrc: string;
  imageAlt: string;
  imageCaption?: string;
  sourceElement?: HTMLElement | null;
}

interface MagazineStore {
  // Page navigation state
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  
  // Image popup state
  imagePopup: ImagePopupState;
  openImagePopup: (src: string, alt: string, caption?: string, sourceElement?: HTMLElement) => void;
  closeImagePopup: () => void;
  
  // UI state
  isTOCOpen: boolean;
  toggleTOC: () => void;
  closeTOC: () => void;
  
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  
  // Reading progress (0-100)
  readingProgress: number;
  updateReadingProgress: (progress: number) => void;
  
  // Page flip lock (prevents multiple simultaneous flips)
  isFlipping: boolean;
  setFlipping: (flipping: boolean) => void;
  
  // Deck flip navigation
  isNavigating: boolean;
  navigationTarget: number | null;
  startNavigation: (targetPage: number) => void;
  endNavigation: () => void;
  
  // NEW FEATURES
  // Bookmarks
  bookmarks: number[];
  toggleBookmark: (pageId: number) => void;
  isBookmarked: (pageId: number) => boolean;
  
  // Sound control
  isSoundMuted: boolean;
  toggleSound: () => void;
  
  // Theme mode
  themeMode: 'light' | 'dark' | 'sepia';
  setThemeMode: (mode: 'light' | 'dark' | 'sepia') => void;
  
  // Thumbnails view
  isThumbnailsOpen: boolean;
  toggleThumbnails: () => void;
  
  // Search
  searchQuery: string;
  searchResults: { pageId: number; context: string }[];
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  
  // Reading history
  readingHistory: number[];
  addToHistory: (pageId: number) => void;
  clearHistory: () => void;
  
  // Reading statistics
  readingStats: {
    pagesRead: Set<number>;
    totalTimeSpent: number; // in seconds
    startTime: number | null;
  };
  updateReadingStats: (pageId: number) => void;
  resetReadingStats: () => void;
  
  // Notes/Annotations
  pageNotes: Record<number, string>;
  setPageNote: (pageId: number, note: string) => void;
  deletePageNote: (pageId: number) => void;
  
  // Stats modal
  isStatsOpen: boolean;
  setIsStatsOpen: (open: boolean) => void;
  
  // Notes modal
  isNotesOpen: boolean;
  setIsNotesOpen: (open: boolean) => void;
  
  // Master index modal
  isIndexOpen: boolean;
  toggleIndex: () => void;
  closeIndex: () => void;
  
  // Share modal
  isShareOpen: boolean;
  setIsShareOpen: (open: boolean) => void;
  
  // PDF Data
  pdfDocument: unknown; // pdfjs.PDFDocumentProxy
  setPdfDocument: (doc: unknown) => void;
  
  pdfOutline: unknown[];
  setPdfOutline: (outline: unknown[]) => void;
  
  pdfTextContent: Array<{ pageIndex: number; text: string }>;
  setPdfTextContent: (content: Array<{ pageIndex: number; text: string }>) => void;

  // Loading state
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useMagazineStore = create<MagazineStore>((set, get) => ({
  // Initial state
  currentPage: 0,
  totalPages: 0,
  
  // PDF Data
  pdfDocument: null,
  pdfOutline: [],
  pdfTextContent: [],
  
  imagePopup: {
    isOpen: false,
    imageSrc: '',
    imageAlt: '',
    imageCaption: undefined,
    sourceElement: null,
  },
  
  isTOCOpen: false,
  isFullscreen: false,
  readingProgress: 0,
  isFlipping: false,
  isNavigating: false,
  navigationTarget: null,
  
  // NEW FEATURES - Initial State
  bookmarks: JSON.parse(localStorage.getItem('magazine-bookmarks') || '[]'),
  isSoundMuted: localStorage.getItem('magazine-sound-muted') === 'true',
  themeMode: (localStorage.getItem('magazine-theme') as 'light' | 'dark' | 'sepia') || 'light',
  isThumbnailsOpen: false,
  searchQuery: '',
  searchResults: [],
  isSearchOpen: false,
  readingHistory: JSON.parse(localStorage.getItem('magazine-reading-history') || '[]'),
  readingStats: {
    pagesRead: new Set(JSON.parse(localStorage.getItem('magazine-pages-read') || '[]')),
    totalTimeSpent: parseInt(localStorage.getItem('magazine-total-time') || '0'),
    startTime: null,
  },
  pageNotes: JSON.parse(localStorage.getItem('magazine-notes') || '{}'),
  isStatsOpen: false,
  isNotesOpen: false,
  isIndexOpen: false,
  isShareOpen: false,
  isLoading: true,
  
  // Actions
  setCurrentPage: (page) => set({ currentPage: page }),
  setTotalPages: (total) => set({ totalPages: total }),
  
  setPdfDocument: (doc) => set({ pdfDocument: doc }),
  setPdfOutline: (outline) => set({ pdfOutline: outline }),
  setPdfTextContent: (content) => set({ pdfTextContent: content }),
  
  openImagePopup: (src, alt, caption, sourceElement) => set({
    imagePopup: {
      isOpen: true,
      imageSrc: src,
      imageAlt: alt,
      imageCaption: caption,
      sourceElement: null, // Don't store DOM elements to avoid circular JSON errors
    }
  }),
  
  closeImagePopup: () => set({
    imagePopup: {
      isOpen: false,
      imageSrc: '',
      imageAlt: '',
      imageCaption: undefined,
      sourceElement: null,
    }
  }),
  
  toggleTOC: () => set((state) => ({ isTOCOpen: !state.isTOCOpen })),
  closeTOC: () => set({ isTOCOpen: false }),
  
  toggleIndex: () => set((state) => ({ isIndexOpen: !state.isIndexOpen })),
  closeIndex: () => set({ isIndexOpen: false }),
  
  toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),
  
  updateReadingProgress: (progress) => set({ readingProgress: progress }),
  
  setFlipping: (flipping) => set({ isFlipping: flipping }),
  
  startNavigation: (targetPage) => set({ isNavigating: true, navigationTarget: targetPage }),
  
  endNavigation: () => set({ isNavigating: false, navigationTarget: null }),
  
  // NEW FEATURES - Actions
  toggleBookmark: (pageId) => set((state) => {
    const newBookmarks = state.bookmarks.includes(pageId)
      ? state.bookmarks.filter(id => id !== pageId)
      : [...state.bookmarks, pageId];
    localStorage.setItem('magazine-bookmarks', JSON.stringify(newBookmarks));
    return { bookmarks: newBookmarks };
  }),
  
  isBookmarked: (pageId) => get().bookmarks.includes(pageId),
  
  toggleSound: () => set((state) => {
    const newMuted = !state.isSoundMuted;
    localStorage.setItem('magazine-sound-muted', String(newMuted));
    return { isSoundMuted: newMuted };
  }),
  
  setThemeMode: (mode) => set(() => {
    localStorage.setItem('magazine-theme', mode);
    return { themeMode: mode };
  }),
  
  toggleThumbnails: () => set((state) => ({ isThumbnailsOpen: !state.isThumbnailsOpen })),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  clearSearch: () => set({ searchQuery: '', searchResults: [] }),
  
  setIsSearchOpen: (open) => set({ isSearchOpen: open }),
  
  addToHistory: (pageId) => set((state) => {
    // Ensure pageId is a number to prevent circular JSON errors
    const numericPageId = typeof pageId === 'number' ? pageId : parseInt(String(pageId)) || 0;
    const newHistory = [numericPageId, ...state.readingHistory.filter(id => id !== numericPageId)].slice(0, 20);
    localStorage.setItem('magazine-reading-history', JSON.stringify(newHistory));
    return { readingHistory: newHistory };
  }),
  
  clearHistory: () => {
    localStorage.removeItem('magazine-reading-history');
    set({ readingHistory: [] });
  },
  
  updateReadingStats: (pageId) => set((state) => {
    // Ensure pageId is a number to prevent circular JSON errors
    const numericPageId = typeof pageId === 'number' ? pageId : parseInt(String(pageId)) || 0;
    const now = Date.now();
    const newPagesRead = new Set(state.readingStats.pagesRead);
    newPagesRead.add(numericPageId);
    
    let newTotalTime = state.readingStats.totalTimeSpent;
    if (state.readingStats.startTime) {
      newTotalTime += Math.floor((now - state.readingStats.startTime) / 1000);
    }
    
    localStorage.setItem('magazine-pages-read', JSON.stringify(Array.from(newPagesRead)));
    localStorage.setItem('magazine-total-time', String(newTotalTime));
    
    return {
      readingStats: {
        pagesRead: newPagesRead,
        totalTimeSpent: newTotalTime,
        startTime: now,
      },
    };
  }),
  
  resetReadingStats: () => {
    localStorage.removeItem('magazine-pages-read');
    localStorage.removeItem('magazine-total-time');
    set({
      readingStats: {
        pagesRead: new Set(),
        totalTimeSpent: 0,
        startTime: null,
      },
    });
  },
  
  setPageNote: (pageId, note) => set((state) => {
    const newNotes = { ...state.pageNotes };
    if (note.trim()) {
      newNotes[pageId] = note.trim();
    } else {
      delete newNotes[pageId];
    }
    localStorage.setItem('magazine-notes', JSON.stringify(newNotes));
    return { pageNotes: newNotes };
  }),
  
  deletePageNote: (pageId) => set((state) => {
    const newNotes = { ...state.pageNotes };
    delete newNotes[pageId];
    localStorage.setItem('magazine-notes', JSON.stringify(newNotes));
    return { pageNotes: newNotes };
  }),
  
  setIsStatsOpen: (open) => set({ isStatsOpen: open }),
  
  setIsNotesOpen: (open) => set({ isNotesOpen: open }),
  
  setIsShareOpen: (open) => set({ isShareOpen: open }),
  
  setLoading: (loading) => set({ isLoading: loading }),
}));
