import { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import { useMagazineStore } from '@/store/magazineStore';
import 'pdfjs-dist/web/pdf_viewer.css';

interface PDFPageProps {
  pageNumber: number;
  pdfDocument: pdfjs.PDFDocumentProxy;
}

export const PDFPage = ({ pageNumber, pdfDocument }: PDFPageProps) => {
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState(0);
  const [pageHeight, setPageHeight] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const annotationLayerRef = useRef<HTMLDivElement>(null);
  const { themeMode, openImagePopup } = useMagazineStore();

  // Used to suppress "unused" warning if we don't use it, but we might want it for debug
  const [ , setIsRendered] = useState(false);

  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
      if (entries[0] && pageContainerRef.current) {
        setPageWidth(pageContainerRef.current.offsetWidth);
        setPageHeight(pageContainerRef.current.offsetHeight);
      }
    });

    if (pageContainerRef.current) {
      resizeObserver.observe(pageContainerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !pdfDocument || pageWidth === 0 || pageHeight === 0) return;

    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    const renderPage = async () => {
      try {
        const page = await pdfDocument.getPage(pageNumber);
        
        // --- SCALING LOGIC ---
        const unscaledViewport = page.getViewport({ scale: 1 });
        
        const scaleX = pageWidth / unscaledViewport.width;
        const scaleY = pageHeight / unscaledViewport.height;
        const scale = Math.min(scaleX, scaleY);
        
        // The viewport of the PDF content at this scale
        const scaledViewport = page.getViewport({ scale });

        // --- ALIGNMENT LOGIC (SEAMLESS SPINE) ---
        // Even Pages (Left Side): Align Content Right (crop left) -> offsetX negative
        // Odd Pages (Right Side): Align Content Left (crop right) -> offsetX zero
        // Cover (Page 1) & Back Cover (Page N): Center -> offsetX centered
        let offsetX = 0;
        const offsetY = (pageHeight - scaledViewport.height) / 2; // Vertically Center

        if (pageNumber === 1 || pageNumber === pdfDocument.numPages) {
          // Front or Back Cover: Center
          offsetX = (pageWidth - scaledViewport.width) / 2;
        } else if (pageNumber % 2 === 0) {
          // Even: Align Right (flush with spine on right)
          offsetX = pageWidth - scaledViewport.width; 
        } else {
          // Odd: Align Left (flush with spine on left)
          offsetX = 0;
        }

        // --- HIGH DPI RENDERING ---
        const dpr = Math.max(window.devicePixelRatio || 1, 2);
        
        // 1. Render Canvas
        const canvas = canvasRef.current;
        if (canvas) {
          const context = canvas.getContext('2d');
          if (context) {
            // Set bitmap size (Resolution)
            canvas.width = pageWidth * dpr;
            canvas.height = pageHeight * dpr;
            
            // Set CSS size (Display) -> FORCE FILL
            canvas.style.width = '100%';
            canvas.style.height = '100%';

            // Fill background
            context.fillStyle = 'white';
            context.fillRect(0, 0, canvas.width, canvas.height);

            // Transform Matrix
            const transform = [
              scale * dpr, 0, 
              0, scale * dpr, 
              offsetX * dpr, offsetY * dpr
            ];

            const renderContext = {
              canvasContext: context,
              viewport: unscaledViewport, // Pass unscaled, transform handles it
              transform: transform,
            };

            renderTask = page.render(renderContext);
            await renderTask.promise;
          }
        }

        // 2. Render Text Layer
        const textLayerDiv = textLayerRef.current;
        if (textLayerDiv) {
          textLayerDiv.innerHTML = '';
          const textContent = await page.getTextContent();
          
          // Set CSS variables for PDF.js text layer
          textLayerDiv.style.setProperty('--scale-factor', `${scale}`);
          
          // Position the TextLayer
          textLayerDiv.style.left = `${offsetX}px`;
          textLayerDiv.style.top = `${offsetY}px`;
          textLayerDiv.style.width = `${scaledViewport.width}px`;
          textLayerDiv.style.height = `${scaledViewport.height}px`;

          const textLayer = new pdfjs.TextLayer({
            textContentSource: textContent,
            container: textLayerDiv,
            viewport: scaledViewport,
          });
          await textLayer.render();
        }

        // 3. Render Annotation Layer
        const annotationLayerDiv = annotationLayerRef.current;
        if (annotationLayerDiv) {
          annotationLayerDiv.innerHTML = '';
          const annotations = await page.getAnnotations();
          
          annotationLayerDiv.style.left = `${offsetX}px`;
          annotationLayerDiv.style.top = `${offsetY}px`;
          annotationLayerDiv.style.width = `${scaledViewport.width}px`;
          annotationLayerDiv.style.height = `${scaledViewport.height}px`;

          const annotationLayer = new pdfjs.AnnotationLayer({
            div: annotationLayerDiv,
            viewport: scaledViewport,
            page: page,
          });

          await annotationLayer.render({
            annotations,
            imageResourcesPath: '',
            renderForms: false,
            linkService: {
              navigateTo: (dest: unknown) => {
                 const handleInternalLink = async (destination: unknown) => {
                    try {
                      let pageIndex = -1;
                      if (typeof destination === 'string') {
                        const resolved = await pdfDocument.getDestination(destination);
                        if (resolved) destination = resolved;
                      }
                      if (Array.isArray(destination)) {
                        const ref = destination[0];
                        pageIndex = await pdfDocument.getPageIndex(ref);
                      }
                      if (pageIndex !== -1) {
                        window.dispatchEvent(new CustomEvent('magazine-navigate', { detail: { pageId: pageIndex } }));
                      }
                    } catch (e) { console.error(e); }
                 };
                 handleInternalLink(dest);
              },
              getDestinationHash: () => '#',
              getAnchorUrl: () => '#',
              setHash: () => {},
              executeNamedAction: () => {},
              cachePageRef: () => {},
              isPageVisible: () => true,
              pagesCount: pdfDocument.numPages,
              page: 0,
              rotation: 0,
              externalLinkTarget: 0,
              externalLinkRel: '',
              externalLinkEnabled: true,
            } as unknown as pdfjs.IPDFLinkService,
          });
        }
        setIsRendered(true);

      } catch (error) {
        if (error instanceof Error && error.name !== 'RenderingCancelledException') {
          console.error(`Error rendering page ${pageNumber}:`, error);
        } else if ((error as { name?: string }).name !== 'RenderingCancelledException') {
             console.error(`Error rendering page ${pageNumber}:`, error);
        }
      }
    };

    renderPage();

    return () => {
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pageNumber, pdfDocument, pageWidth, pageHeight]);

  const handleInteraction = (e: React.PointerEvent | React.MouseEvent) => {
    // Get dimensions of the viewport (TextLayer/Content)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;
    
    const cornerSize = 100; 

    // Check if interaction is within any of the 4 corners
    const isTopLeft = x < cornerSize && y < cornerSize;
    const isTopRight = x > w - cornerSize && y < cornerSize;
    const isBottomLeft = x < cornerSize && y > h - cornerSize;
    const isBottomRight = x > w - cornerSize && y > h - cornerSize;
    
    const isCorner = isTopLeft || isTopRight || isBottomLeft || isBottomRight;


  };

  return (
    <div 
      ref={pageContainerRef}
      className="w-full h-full bg-white relative group overflow-hidden"
      onDoubleClick={() => {
        if (canvasRef.current) {
           openImagePopup(
             canvasRef.current.toDataURL('image/jpeg', 0.9), 
             `Page ${pageNumber}`, 
             "Zoomed View"
           );
        }
      }}
    >
      {/* Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        className="page-canvas absolute top-0 left-0 z-0"
        style={{ 
          filter: themeMode === 'dark' ? 'brightness(0.8)' : 'none',
          transition: 'filter 0.3s ease',
        }} 
      />

      {/* Text Layer */}
      <div 
        ref={textLayerRef}
        className="textLayer absolute z-50"
        onPointerDown={handleInteraction}
        onMouseDown={handleInteraction}
        style={{
          opacity: 1, 
          mixBlendMode: 'multiply',
          userSelect: 'text',
          WebkitUserSelect: 'text',
          cursor: 'text', 
          pointerEvents: 'auto', 
        }}
      />

      {/* Annotation Layer */}
      <div
        ref={annotationLayerRef}
        className="annotationLayer absolute z-50"
        style={{
           pointerEvents: 'auto'
        }}
      />
    </div>
  );
};
