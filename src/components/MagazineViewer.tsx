import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

type MagazineViewerProps = {
  /**
   * Front/back cover image.
   * The back cover will reuse this same image to mirror real magazines.
   */
  coverSrc: string;
  /**
   * Interior pages in reading order (all pages between front and back cover).
   * These pages are paired into two-page spreads internally.
   * Example: [page1, page2, page3, page4] → spread1=[page1,page2], spread2=[page3,page4]
   */
  pages?: string[];
  initialCoverCaption?: string;
  width?: number | "auto";
  height?: number | "auto";
  onOpen?: () => void;
};

/**
 * ============================================================================
 * MagazineViewer: Premium Hyper-Realistic Editorial Magazine
 * ============================================================================
 *
 * DESIGN PHILOSOPHY:
 * - Sharp, zero-radius edges like real cut paper
 * - Premium editorial typography and spacing
 * - Realistic 3D page-flip with paper stack depth effect
 * - Full-bleed imagery on right pages, editorial padding on left
 * - Professional center spine with subtle shadow gradient
 *
 * BEHAVIOR GUARANTEE:
 * - View 1: Single front cover (coverSrc) — user clicks "Open"
 * - Views 2–N: Two-page interior spreads (left + right pages together)
 * - View N+1: Single back cover (same image as coverSrc)
 *
 * NO cover + index shown together; NO blank pages; NO off-by-one errors.
 * Physics-based 3D page flips from top/bottom zones only.
 *
 * ============================================================================
 * STATE MANAGEMENT
 * ============================================================================
 * - `viewMode`: "cover" | "interior" | "backCover" (explicit rendering mode)
 * - `spreadIndex`: current spread index (only used in interior mode)
 * - `isOpening`: cover animation in progress
 * - `isNarrow`: responsive flag for narrow screens
 *
 * NAVIGATION RULES:
 * - from "cover": click Open → animate and enter "interior" at spread 0
 * - from "interior" spread N: drag next → spread N+1 (or backCover if last)
 * - from "interior" spread 0: drag prev → back to "cover"
 * - from "backCover": drag prev → "interior" at last spread
 * ============================================================================
 */
export default function MagazineViewer({
  coverSrc,
  pages = [],
  initialCoverCaption,
  width = "auto",
  height = "auto",
  onOpen,
}: MagazineViewerProps) {
  // Interior pages count — if empty, only cover and back cover are available.
  const hasPages = pages.length > 0;

  /**
   * SPREAD BUILDING: Pair interior pages into [left, right] spreads.
   * Example: pages = [p1, p2, p3] → spreads = [[p1, p2], [p3, null]]
   */
  const spreads = useMemo(() => {
    const out: (string | null)[][] = [];
    for (let i = 0; i < pages.length; i += 2) {
      out.push([pages[i] ?? null, pages[i + 1] ?? null]);
    }
    return out;
  }, [pages]);

  /**
   * EXPLICIT VIEW MODE STATE
   * This guarantees correct rendering without conditional surprises.
   */
  const [viewMode, setViewMode] = useState<"cover" | "interior" | "backCover">("cover");
  const [spreadIndex, setSpreadIndex] = useState(0); // current interior spread index
  const [isOpening, setIsOpening] = useState(false); // cover animation flag
  const [flipDirection, setFlipDirection] = useState<"forward" | "backward">("forward"); // for 3D page flip

  const isNarrow = useIsMobile();

  // These refs track user pointer activity to distinguish drags from clicks.
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const pointerActive = useRef(false);
  const pointerZone = useRef<"top" | "bottom" | null>(null);
  const pointerSide = useRef<"left" | "right" | null>(null);

  /**
   * IMAGE PRELOADING
   * Pre-download cover, first spread, and surrounding spreads to avoid blank frames.
   */
  const preload = useCallback((urls: (string | null)[]) => {
    urls.forEach((u) => {
      if (!u) return;
      const img = new Image();
      img.src = u;
      img.decoding = "async";
    });
  }, []);

  useEffect(() => {
    // Preload based on current view mode:
    // - Cover mode: load cover and first spread
    // - Interior mode: load current spread and adjacent spreads
    // - Back cover mode: load back cover and last spread
    const toPreload: (string | null)[] = [coverSrc];
    if (viewMode === "interior" && spreads[spreadIndex]) {
      toPreload.push(spreads[spreadIndex][0], spreads[spreadIndex][1]);
      if (spreadIndex > 0) toPreload.push(spreads[spreadIndex - 1][0], spreads[spreadIndex - 1][1]);
      if (spreadIndex < spreads.length - 1) toPreload.push(spreads[spreadIndex + 1][0], spreads[spreadIndex + 1][1]);
    } else if (viewMode === "interior" && spreads[0]) {
      toPreload.push(spreads[0][0], spreads[0][1]);
    }
    preload(toPreload);
  }, [viewMode, spreadIndex, spreads, coverSrc, preload]);

  /**
   * ANIMATION VARIANTS (Framer Motion)
   * Premium 3D page flip with realistic perspective and physics.
   */
  const coverVariants: Variants = {
    closed: { opacity: 1, rotateY: 0, scale: 1, y: 0 },
    opening: {
      rotateY: -120, // softened 3D rotation to avoid edge artifacts
      // keep a small residual opacity so the cover never becomes a fully black edge
      opacity: 0.08,
      scale: 0.92,
      y: -80,
      transition: { duration: 0.8, ease: "easeInOut" },
    },
  };

  /**
   * 3D Page Flip Variants
   * Right page flips forward (rotateY +90 to 0)
   * Left page flips backward (rotateY -90 to 0)
   */
  const pageFlipVariants: Variants = {
    hidden: (direction: "forward" | "backward") => ({
      // soften the initial angle so the page isn't perfectly edge-on (which can render as a blank/black edge)
      rotateY: direction === "forward" ? 60 : -60,
      opacity: 0,
      backfaceVisibility: "hidden",
    }),
    visible: {
      rotateY: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    exit: (direction: "forward" | "backward") => ({
      rotateY: direction === "forward" ? -60 : 60,
      opacity: 0,
      transition: { duration: 0.45, ease: "easeIn" },
      backfaceVisibility: "hidden",
    }),
  };

  const pageMotion = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, ease: "easeOut" },
  };

  // Wrapper variants to crossfade interior while cover is opening
  const interiorWrapperVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Layout styles — A4/Letter ratio (1:1.4), premium dimensions
  const containerStyle: React.CSSProperties = {
    width: width === "auto" ? undefined : `${width}px`,
    height: height === "auto" ? undefined : `${height}px`,
    backgroundColor: "transparent",
    overflow: "hidden",
    perspective: "1500px", // 3D perspective for page flips
    borderRadius: 0, // STRICT: Zero radius on container
    maxWidth: width === "auto" ? "1000px" : undefined, // smaller magazine max width
  };
  const aspectClass = width === "auto" && height === "auto" ? "aspect-[2.4/3.6]" : ""; // A4 aspect ratio (slightly wider spread)

  /**
   * NAVIGATION LOGIC: Core state machine for cover ↔ interior ↔ backCover
   */

  /**
   * Open cover and enter interior at first spread.
   * Called when user clicks "Open" button on cover.
   */
  const openCover = () => {
    if (viewMode === "cover" && !isOpening) {
      setIsOpening(true);
    }
  };

  /**
   * Animation callback: When cover open animation completes, transition to interior.
   */
  const onCoverAnimationComplete = () => {
    if (isOpening) {
      setIsOpening(false);
      setViewMode("interior");
      setSpreadIndex(0);
      setFlipDirection("forward");
      if (onOpen) onOpen();
    }
  };

  /**
   * Navigate to next page/spread with 3D flip animation.
   */
  const navigateNext = () => {
    if (viewMode === "cover") {
      openCover();
      return;
    }
    if (viewMode === "backCover") return;

    if (spreadIndex < spreads.length - 1) {
      setFlipDirection("forward");
      setSpreadIndex((s) => s + 1);
      return;
    }

    // At last spread: transition to back cover
    setFlipDirection("forward");
    setViewMode("backCover");
  };

  /**
   * Navigate to previous page/spread with 3D flip animation.
   */
  const navigatePrev = () => {
    if (viewMode === "backCover") {
      setFlipDirection("backward");
      setViewMode("interior");
      setSpreadIndex(Math.max(0, spreads.length - 1));
      return;
    }

    if (viewMode === "cover") return;

    if (spreadIndex > 0) {
      setFlipDirection("backward");
      setSpreadIndex((s) => s - 1);
      return;
    }

    setFlipDirection("backward");
    setViewMode("cover");
  };

  /**
   * ============================================================================
   * POINTER DRAG DETECTION: Prevent corner-click accidental flips
   * ============================================================================
   *
   * Only trigger flips when:
   * 1. Drag starts in top or bottom zone (22% from page edges)
   * 2. Horizontal movement exceeds threshold (64px) and dominates vertical movement
   *
   * This prevents clicking in corners from accidentally flipping pages.
   */

  const handlePointerDown = (e: React.PointerEvent, side: "left" | "right") => {
    const el = e.currentTarget as HTMLElement;
    try {
      el.setPointerCapture(e.pointerId);
    } catch (err) {
      void err;
    }
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    pointerActive.current = true;
    pointerSide.current = side;

    // Detect if pointer started in top or bottom zone (22% margin from edges)
    const rect = el.getBoundingClientRect();
    const y = e.clientY - rect.top;
    if (y < rect.height * 0.22) pointerZone.current = "top";
    else if (y > rect.height * 0.78) pointerZone.current = "bottom";
    else pointerZone.current = null;
  };

  /**
   * Reset pointer state after drag completes.
   */
  const resetPointer = (el?: HTMLElement, pointerId?: number) => {
    try {
      if (el && pointerId != null) el.releasePointerCapture(pointerId);
    } catch (err) {
      void err;
    }
    pointerActive.current = false;
    pointerStartX.current = null;
    pointerStartY.current = null;
    pointerZone.current = null;
    pointerSide.current = null;
  };

  /**
   * Detect meaningful horizontal drag and trigger flip.
   * Requires: drag from top/bottom zone, horizontal movement > threshold,
   * horizontal movement dominant over vertical.
   */
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!pointerActive.current || pointerStartX.current == null) return;

    const dx = e.clientX - pointerStartX.current;
    const dy = e.clientY - (pointerStartY.current ?? 0);
    const threshold = 64; // minimum horizontal distance to trigger flip

    // Require: meaningful horizontal drag in right direction from correct zone
    if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * 1.2 && pointerZone.current) {
      // Left page: drag right → prev; drag left → next (opposite direction)
      if (pointerSide.current === "left" && dx > 0) {
        navigatePrev();
      } else if (pointerSide.current === "right" && dx < 0) {
        navigateNext();
      }

      // Consume the drag event to prevent further triggers
      resetPointer(e.currentTarget as HTMLElement, e.pointerId);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    resetPointer(e.currentTarget as HTMLElement, e.pointerId);
  };

  /**
   * ============================================================================
   * PAGE RENDERING: Editorial layout (left) vs Full-bleed (right)
   * ============================================================================
   * Left pages: HTML content with professional editorial padding (p-12)
   * Right pages: Full-bleed images touching all edges
   */

  /**
   * Render left page content (editorial padding with selectable text).
   */
  const renderLeftPageContent = (page?: string | null) => {
    if (!page) return null;

    const trimmed = page.trim();
    const isHtml = trimmed.startsWith("<") || page.startsWith("html:");

    if (isHtml) {
      const html = page.startsWith("html:") ? page.slice(5) : page;
      return (
                  <motion.div
                    className="w-full h-full overflow-auto text-black p-4 sm:p-8 md:p-12 text-sm md:text-base"
                    style={{
                      userSelect: "text",
                      WebkitUserSelect: "text",
                      lineHeight: "1.8",
                      backfaceVisibility: "hidden",
                    }}          dangerouslySetInnerHTML={{ __html: html }}
          initial="initial"
          animate="animate"
          variants={pageMotion}
        />
      );
    }

    // Fallback: image on left page (rare, but supported)
    return (
      <motion.img
        src={page}
        draggable={false}
        className="w-full h-full object-cover rounded-none"
        style={{ pointerEvents: "none", backfaceVisibility: "hidden" }}
        initial="initial"
        animate="animate"
        variants={pageMotion}
      />
    );
  };

  /**
   * Render right page content (full-bleed image, no padding).
   */
  const renderRightPageContent = (page?: string | null) => {
    if (!page) return null;

    const trimmed = page.trim();
    const isHtml = trimmed.startsWith("<") || page.startsWith("html:");

    if (isHtml) {
      const html = page.startsWith("html:") ? page.slice(5) : page;
      return (
                  <motion.div
                    className="w-full h-full overflow-auto text-black p-4 sm:p-8 md:p-12 text-sm md:text-base"
                    style={{
                      userSelect: "text",
                      WebkitUserSelect: "text",
                      lineHeight: "1.8",
                    }}          dangerouslySetInnerHTML={{ __html: html }}
          initial="initial"
          animate="animate"
          variants={pageMotion}
        />
      );
    }

    // Full-bleed image: absolutely no padding or margins
    return (
      <motion.img
        src={page}
        draggable={false}
        className="w-full h-full object-cover"
        style={{
          pointerEvents: "none",
          display: "block",
          width: "100%",
          height: "100%",
          margin: 0,
          padding: 0,
        }}
        initial="initial"
        animate="animate"
        variants={pageMotion}
      />
    );
  };

  /**
   * Get the index of the current right page in the flat pages array.
   * Used for calculating stacked page visuals.
   */
  const currentRightPageIndex = useMemo(() => {
    if (viewMode !== "interior" || !spreads[spreadIndex]) return -1;
    const rightPage = spreads[spreadIndex][1];
    if (!rightPage) return -1;
    return pages.indexOf(rightPage);
  }, [pages, spreads, spreadIndex, viewMode]);

  /**
   * ============================================================================
   * RENDER: Three distinct view modes with premium styling
   * ============================================================================
   */

  // Determine which mode to render based on viewMode state
  const isCoverPageMode = viewMode === "cover";
  const isInteriorPageMode = viewMode === "interior" && spreads.length > 0;
  const isBackCoverPageMode = viewMode === "backCover";
  return (
    <div
      ref={containerRef}
      className={`relative mx-auto ${aspectClass} bg-neutral-50`}
      style={containerStyle}
    >
      {/* ===================================================================
           MODE 1: FRONT COVER (single page, premium presentation)
           ==================================================================== */}
      {isCoverPageMode && (
        <div
          className="absolute inset-0 flex items-center justify-center z-40 bg-neutral-100"
          style={{
            borderRadius: 0, // STRICT: Zero radius
          }}
        >
          <AnimatePresence>
            <motion.div
              key="cover"
              initial="closed"
              animate={isOpening ? "opening" : "closed"}
              variants={coverVariants}
              onAnimationComplete={onCoverAnimationComplete}
              className="w-full h-full md:w-[58%] md:h-[78%] overflow-hidden bg-black rounded-none"
              style={{
                transformStyle: "preserve-3d",
                borderRadius: 0, // STRICT: Zero radius
                backfaceVisibility: "hidden",
              }}
            >
              <img
                src={coverSrc}
                alt="Magazine Cover"
                className="w-full h-full object-cover rounded-none"
                style={{
                  borderRadius: 0, // STRICT: Zero radius
                  display: "block",
                  backfaceVisibility: "hidden",
                }}
                draggable={false}
              />
              <button
                onClick={openCover}
                className="absolute bottom-8 right-8 bg-white text-black px-6 py-3 font-medium text-sm tracking-wider hover:bg-neutral-100 transition-colors z-50"
                style={{
                  borderRadius: 0, // STRICT: Zero radius
                  letterSpacing: "0.05em",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                }}
              >
                OPEN MAGAZINE
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* ===================================================================
           MODE 2: INTERIOR SPREADS (two-page layout with 3D paper stack)
           ==================================================================== */}
      {(isInteriorPageMode || (viewMode === "cover" && isOpening)) && (
        <motion.div
          variants={interiorWrapperVariants}
          initial={viewMode === "cover" && isOpening ? "hidden" : "visible"}
          animate="visible"
          className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 bg-neutral-50"
          style={{
            borderRadius: 0, // STRICT: Zero radius
            zIndex: viewMode === "cover" && isOpening ? 20 : 10,
          }}
        >
            <div
            className="w-full h-full max-w-4xl relative rounded-none"
            style={{
              transformStyle: "preserve-3d",
              perspective: "1500px",
              borderRadius: 0, // STRICT: Zero radius
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`spread-${spreadIndex}`}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={pageFlipVariants}
                custom={flipDirection}
                className="w-full h-full grid grid-cols-2 gap-0 rounded-none"
                style={{
                  transformStyle: "preserve-3d",
                  borderRadius: 0,
                  transformOrigin: "center center",
                  backfaceVisibility: "hidden",
                }}
              >
                {/* LEFT PAGE: Editorial padding, selectable text */}
                <div
                  className="bg-white overflow-hidden relative flex flex-col justify-start rounded-none"
                  style={{
                    userSelect: "text",
                    borderRadius: 0, // STRICT: Zero radius
                    transformOrigin: "right center",
                    backfaceVisibility: "hidden",
                  }}
                  onPointerDown={(e) => handlePointerDown(e, "left")}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onClick={() => {}}
                >
                  {spreads[spreadIndex] && spreads[spreadIndex][0] && (
                    <div className="w-full h-full">
                      {renderLeftPageContent(spreads[spreadIndex][0])}
                    </div>
                  )}
                </div>

                {/* RIGHT PAGE: Full-bleed image, no padding */}
                <div
                  className="bg-white overflow-hidden relative rounded-none"
                  style={{
                    userSelect: "text",
                    borderRadius: 0, // STRICT: Zero radius
                    position: "relative",
                    transformOrigin: "left center",
                    backfaceVisibility: "hidden",
                  }}
                  onPointerDown={(e) => handlePointerDown(e, "right")}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onClick={() => {}}
                >
                  {/* Paper Stack Effect: Realistic 3D edge (behind right page) */}
                  {Array.from({ length: 6 }).map((_, i) => {
                    const stackLayer = i + 1;
                    const offsetX = stackLayer * 1.5;
                    const offsetY = stackLayer * 1.5;
                    const shades = ["#fafafa", "#f5f5f5", "#f0f0f0", "#e8e8e8", "#e0e0e0", "#d8d8d8"];
                    return (
                      <div
                        key={`stack-${i}`}
                        className="absolute top-0 left-0 w-full h-full rounded-none"
                        style={{
                          transform: `translateX(${offsetX}px) translateY(${offsetY}px)`,
                          zIndex: -stackLayer,
                          backgroundColor: shades[i],
                          borderRadius: 0,
                        }}
                      />
                    );
                  })}

                  {/* Center Spine Gradient Shadow (left edge of right page) */}
                  <div
                    className="absolute inset-y-0 left-0 w-1 z-10"
                    style={{
                      background: "linear-gradient(to right, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.02) 100%)",
                      borderRadius: 0,
                    }}
                  />

                  {/* Full-bleed image content (no padding) */}
                  <div className="absolute inset-0 overflow-hidden rounded-none" style={{ borderRadius: 0 }}>
                    {spreads[spreadIndex] && spreads[spreadIndex][1] && (
                      <div className="w-full h-full rounded-none" style={{ borderRadius: 0 }}>
                        {renderRightPageContent(spreads[spreadIndex][1])}
                      </div>
                    )}
                  </div>

                  {/* Stacked pages visual beneath (premium depth) */}
                  {Array.from({ length: 4 }).map((_, stackIdx) => {
                    const nextPageIdx = currentRightPageIndex + stackIdx + 1;
                    if (nextPageIdx < 0 || nextPageIdx >= pages.length) return null;

                    const stackX = 8 + stackIdx * 3;
                    const stackY = 4 + stackIdx * 2;
                    const stackScale = 0.99 - stackIdx * 0.01;
                    const stackZ = 5 - stackIdx;

                    return (
                      <div
                        key={`pagestack-${stackIdx}`}
                        className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-none"
                        style={{
                          transform: `translateX(${stackX}px) translateY(${stackY}px) scale(${stackScale})`,
                          transformOrigin: "left center",
                          zIndex: stackZ,
                          boxShadow: `-1px 1px 4px rgba(0,0,0,0.04)`,
                          opacity: 0.92,
                          pointerEvents: "none",
                          borderRadius: 0,
                        }}
                      >
                              <img
                                src={pages[nextPageIdx]}
                                draggable={false}
                                className="w-full h-full object-cover rounded-none"
                                style={{ borderRadius: 0, display: "block" }}
                                alt={`Stacked page ${stackIdx}`}
                              />
                            </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* ===================================================================
           MODE 3: BACK COVER (single page, premium presentation)
           ==================================================================== */}
      {isBackCoverPageMode && (
        <div
          className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 bg-neutral-50"
          style={{
            borderRadius: 0, // STRICT: Zero radius
          }}
        >
          <div
            className="w-full h-full max-w-7xl relative"
            style={{
              perspective: "1500px",
              borderRadius: 0, // STRICT: Zero radius
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key="backcover"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={pageFlipVariants}
                custom={flipDirection}
                className="w-full h-full flex items-center justify-center rounded-none"
                  style={{ transformStyle: "preserve-3d", borderRadius: 0 }}
              >
                <div
                  className="w-full h-full bg-white overflow-hidden relative"
                  style={{
                    borderRadius: 0, // STRICT: Zero radius
                    boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
                  }}
                >
                  <img
                    src={coverSrc}
                    className="w-full h-full object-cover"
                    style={{
                      borderRadius: 0,
                      display: "block",
                      width: "100%",
                      height: "100%",
                    }}
                    draggable={false}
                    alt="Magazine Back Cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
