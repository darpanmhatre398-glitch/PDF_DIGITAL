import { useEffect, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import * as pdfjs from 'pdfjs-dist';
// @ts-expect-error - Worker URL import
import workerUrl from 'pdfjs-dist/build/pdf.worker.mjs?url';
import { useMagazineStore } from '@/store/magazineStore';
import { MagazineControls } from '../navigation/MagazineControls';
import { PDFPage } from '../pdf/PDFPage';
import { TableOfContents } from '../navigation/TableOfContents';
import { ThumbnailsGrid } from '../navigation/ThumbnailsGrid';
import { SearchModal } from '../interactive/SearchModal';
import { PageNotes } from '../interactive/PageNotes';
import { ShareModal } from '../interactive/ShareModal';
import { ReadingStats } from '../interactive/ReadingStats';
import { ImagePopup } from '../interactive/ImagePopup';
import { KeyboardShortcuts } from '../navigation/KeyboardShortcuts';
import { DeckFlipNavigation } from '../navigation/DeckFlipNavigation';
import { toast } from 'sonner';
import { PdfMagazineEntry, PdfMagazineManifest } from '@/types/pdfManifest';

const manifestPath = '/magazines/manifest.json';
const fallbackMagazine: PdfMagazineEntry = {
  id: 'sop',
  title: 'SOP',
  fileName: 'SOP.pdf',
  url: '/SOP.pdf',
  pageCount: 1,
  toc: [],
  textIndex: [],
  linkIndex: [],
  generatedAt: '',
};

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export const MagazineLayout = () => {
  const flipBookRef = useRef<unknown>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // PDF State
  const [pdfDocument, setPdfDocument] = useState<pdfjs.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [activeMagazine, setActiveMagazine] = useState<PdfMagazineEntry>(fallbackMagazine);

  const { 
    currentPage, 
    setCurrentPage, 
    setTotalPages,
    isFullscreen,
    setFlipping,
    isSoundMuted,
    themeMode,
    isLoading,
    isTOCOpen,
    setLoading,
    startNavigation,
    endNavigation,
    addToHistory,
    updateReadingStats,
    setPdfDocument: setStorePdfDocument,
    setPdfOutline,
    setPdfTextContent,
  } = useMagazineStore();

  // Load PDF on mount
  useEffect(() => {
    const loadPdf = async () => {
      try {
        // Only set loading initially if we don't have the document
        if (!pdfDocument) {
            setLoading(true);
        }
        
        const manifest = await fetch(manifestPath, { cache: 'no-store' })
          .then((response) => (response.ok ? response.json() : null))
          .catch(() => null) as PdfMagazineManifest | null;
        const requestedMagazine = new URLSearchParams(window.location.search).get('magazine');
        const selectedMagazine =
          manifest?.magazines.find(
            (magazine) =>
              requestedMagazine &&
              (magazine.id === requestedMagazine || magazine.fileName.toLowerCase() === requestedMagazine.toLowerCase())
          ) ||
          manifest?.magazines.find((magazine) => magazine.id === manifest.defaultMagazineId) ||
          manifest?.magazines[0] ||
          fallbackMagazine;

        setActiveMagazine(selectedMagazine);
        setPdfTextContent(selectedMagazine.textIndex || []);

        const loadingTask = pdfjs.getDocument(selectedMagazine.url);
        const pdf = await loadingTask.promise;
        
        setPdfDocument(pdf);
        setStorePdfDocument(pdf); // Store for other components
        setNumPages(pdf.numPages);
        setTotalPages(pdf.numPages);

        // Load Outline (TOC)
        pdf.getOutline().then((outline: unknown[]) => {
          setPdfOutline(outline || []);
        }).catch(err => console.error("Error loading outline:", err));

        // Background fallback for older manifests that do not contain a text index.
        if (!selectedMagazine.textIndex?.length) {
          const loadTextContent = async () => {
            const textContent = [];
            for (let i = 1; i <= pdf.numPages; i++) {
              try {
                const page = await pdf.getPage(i);
                const content = await page.getTextContent();
                const text = content.items.map((item: { str: string } | unknown) => (item as { str: string }).str).join(' ');
                textContent.push({ pageIndex: i - 1, text });
              } catch (e) {
                console.warn(`Failed to load text for page ${i}`, e);
              }
            }
            setPdfTextContent(textContent);
          };
          loadTextContent();
        }
        
        // Initialize audio
        audioRef.current = new Audio('/sounds/page-flip.mp3');
        audioRef.current.volume = 0.3;
        
        setLoading(false);
        
        const hasShownWelcome = sessionStorage.getItem('magazine-welcome-shown');
        if (!hasShownWelcome) {
          toast.success(`${selectedMagazine.title} loaded successfully!`, {
            description: 'Use arrow keys or swipe to navigate',
          });
          sessionStorage.setItem('magazine-welcome-shown', 'true');
        }
      } catch (err) {
        console.error('Error loading PDF:', err);
        setError('Failed to load the magazine PDF. Please run npm run prepare:magazines and refresh.');
        setLoading(false);
      }
    };

    if (!pdfDocument) {
        loadPdf();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setTotalPages, setLoading]); 

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      const { imagePopup } = useMagazineStore.getState();
      if (imagePopup.isOpen) return;

      switch (e.key) {
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          handlePrevPage();
          break;
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          handleNextPage();
          break;
        case 'Home':
          e.preventDefault();
          handlePageSelect(0);
          break;
        case 'End':
          e.preventDefault();
          handlePageSelect(numPages - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, numPages]);

  // Handle fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.documentElement.requestFullscreen?.();
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.();
    }
  }, [isFullscreen]);

  const handlePageFlip = (e: { data: number } | number) => {
    const pageNum = typeof e === 'number' ? e : (e?.data || 0);
    setCurrentPage(pageNum);
    setFlipping(false);
    addToHistory(pageNum);
    updateReadingStats(pageNum);
    
    if (audioRef.current && !isSoundMuted) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  // Listen for navigation events from hyperlinks and search
  useEffect(() => {
    const handleNavigate = (e: CustomEvent<{ pageId: number }>) => {
      const targetPageId = e.detail.pageId;
      console.log('Navigation event received, target page:', targetPageId);
      
      if (!flipBookRef.current) {
        console.warn('FlipBook ref not available');
        return;
      }
      
      // Use the centralized page select logic
      handlePageSelect(targetPageId);
    };
    
    window.addEventListener('magazine-navigate', handleNavigate as EventListener);
    
    return () => {
      window.removeEventListener('magazine-navigate', handleNavigate as EventListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, numPages]); 

  const handlePrevPage = () => {
    if (flipBookRef.current && currentPage > 0) {
      setFlipping(true);
      // @ts-expect-error - react-pageflip types are incomplete
      flipBookRef.current.pageFlip().flipPrev();
    }
  };

  const handleNextPage = () => {
    if (flipBookRef.current && currentPage < numPages - 1) {
      setFlipping(true);
      // @ts-expect-error - react-pageflip types are incomplete
      flipBookRef.current.pageFlip().flipNext();
    }
  };

  const handlePageSelect = (pageId: number) => {
    // Ensure pageId is within bounds
    const safePageId = Math.max(0, Math.min(pageId, numPages - 1));
    
    if (flipBookRef.current) {
      const distance = Math.abs(safePageId - currentPage);
      
      // If distance is significant, animate the flip
      if (distance > 2) {
        setFlipping(true);
        startNavigation(safePageId);
        
        // Calculate flip speed based on distance (faster for longer jumps)
        const baseTime = 150;
        const flipTime = Math.max(50, baseTime - Math.min(distance * 2, 100));
        
        let currentFlip = currentPage;
        const direction = safePageId > currentPage ? 1 : -1;
        
        const flipInterval = setInterval(() => {
          // Check if we've reached the target or passed it
          if ((direction > 0 && currentFlip < safePageId) || (direction < 0 && currentFlip > safePageId)) {
            currentFlip += direction;
            try {
                // @ts-expect-error - react-pageflip types are incomplete
                flipBookRef.current?.pageFlip().flip(currentFlip);
            } catch (e) {
                console.warn("Flip animation interrupted", e);
                clearInterval(flipInterval);
                setFlipping(false);
                endNavigation();
            }
          } else {
            clearInterval(flipInterval);
            setFlipping(false);
            endNavigation();
          }
        }, flipTime);
      } else {
        setFlipping(true);
        try {
            // @ts-expect-error - react-pageflip types are incomplete
            flipBookRef.current.pageFlip().flip(safePageId);
        } catch(e) {
            console.warn("Flip failed", e);
            setFlipping(false);
        }
      }
    }
  };

  const handleTocPageSelect = (pageId: number) => {
    const safePageId = Math.max(0, Math.min(pageId, numPages - 1));

    if (flipBookRef.current) {
      setFlipping(true);
      try {
        // @ts-expect-error - react-pageflip types are incomplete
        flipBookRef.current.pageFlip().turnToPage(safePageId);
        setCurrentPage(safePageId);
        setFlipping(false);
        addToHistory(safePageId);
        updateReadingStats(safePageId);
      } catch (e) {
        console.warn("TOC jump failed", e);
        setFlipping(false);
      }
    }
  };

  if (error) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-red-50 text-red-600">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`magazine-layout-container ${isFullscreen ? 'fullscreen-mode' : ''} ${isTOCOpen ? 'toc-open' : ''} ${themeMode === 'dark' ? 'dark' : ''} ${themeMode === 'sepia' ? 'sepia-mode' : ''}`}>
      
      {!isLoading && pdfDocument && (
        <div className="book-wrapper">
          
          {/* Spine Shadow Overlay (Seamless, overlay on top of pages) */}
          {currentPage > 0 && currentPage < numPages - 1 && (
            <div className="spine-shadow-overlay" />
          )}

          <HTMLFlipBook
            ref={flipBookRef}
            width={794} /* A4 Width @ 96 DPI */
            height={1123} /* A4 Height @ 96 DPI */
            size="stretch"
            minWidth={400}
            maxWidth={1000}
            minHeight={565} 
            maxHeight={1414}
            maxShadowOpacity={0.2}
            showCover={true}
            mobileScrollSupport={false}
            onFlip={handlePageFlip}
            startPage={0}
            drawShadow={true}
            flippingTime={600}
            usePortrait={true}
            startZIndex={0}
            autoSize={true}
            clickEventForward={false}
            useMouseEvents={true}
            swipeDistance={80}
            showPageCorners={false}
            disableFlipByClick={true}
            className="magazine-flipbook"
          >
            {Array.from({ length: numPages }, (_, i) => (
              <div 
                key={`page-${i + 1}`}
                className={`page ${
                  i === 0 ? 'cover-page' : 
                  i === numPages - 1 ? 'back-cover-page' : 
                  'content-page'
                }`}
                data-page-index={i}
              >
                <PDFPage 
                  pageNumber={i + 1} 
                  pdfDocument={pdfDocument}
                />
              </div>
            ))}
          </HTMLFlipBook>
        </div>
      )}

      <MagazineControls
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        canGoPrev={currentPage > 0}
        canGoNext={currentPage < numPages - 1}
      />

      {/* Modals & Overlays */}
      <TableOfContents
        onPageSelect={handleTocPageSelect}
        fallbackToc={activeMagazine.toc}
        magazineTitle={activeMagazine.title}
      />
      <ThumbnailsGrid onPageSelect={handlePageSelect} />
      <SearchModal />
      <PageNotes />
      <ReadingStats />
      <ShareModal />
      <KeyboardShortcuts />
      <DeckFlipNavigation />
      <ImagePopup />
    </div>
  );
};
