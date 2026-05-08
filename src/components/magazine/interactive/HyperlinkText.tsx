import { toast } from "sonner";

interface HyperlinkTextProps {
  text: string;
  linkMap: Record<string, number>; // keyword -> page ID mapping
}

/**
 * Component that renders text with clickable hyperlinks that navigate to specific pages.
 * Links are styled in accent color and trigger fast page navigation when clicked.
 */
export function HyperlinkText({ text, linkMap }: HyperlinkTextProps) {
  const handleLinkClick = (pageId: number, keyword: string) => {
    if (!pageId && pageId !== 0) {
      console.warn('HyperlinkText: Invalid pageId', pageId, 'for keyword', keyword);
      return;
    }
    
    // Dispatch custom event to trigger animated page navigation
    const event = new CustomEvent('magazine-navigate', {
      detail: { pageId }
    });
    window.dispatchEvent(event);
    
    toast.success(`Navigating to: ${keyword}`, {
      duration: 2000,
    });
  };

  // Parse text and create clickable spans for keywords
  const renderTextWithLinks = () => {
    if (!linkMap || Object.keys(linkMap).length === 0) {
      return <span>{text}</span>;
    }
    
    const elements: JSX.Element[] = [];
    let lastIndex = 0;

    // Sort keywords by length (longest first) to avoid partial matches
    const sortedKeywords = Object.keys(linkMap).sort((a, b) => b.length - a.length);

    // Find all keyword positions
    const matches: { keyword: string; index: number; length: number }[] = [];
    
    sortedKeywords.forEach((keyword) => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      let match;
      
      while ((match = regex.exec(text)) !== null) {
        // Check if this position is already matched
        const isOverlapping = matches.some(
          (m) => match!.index >= m.index && match!.index < m.index + m.length
        );
        
        if (!isOverlapping) {
          matches.push({
            keyword: match[0],
            index: match.index,
            length: match[0].length,
          });
        }
      }
    });

    // Sort matches by position
    matches.sort((a, b) => a.index - b.index);

    // Build elements with links
    matches.forEach((match, idx) => {
      // Add text before the link
      if (match.index > lastIndex) {
        elements.push(
          <span key={`text-before-${idx}`}>
            {text.substring(lastIndex, match.index)}
          </span>
        );
      }

      // Add the link - try exact match first, then lowercase
      let pageId = linkMap[match.keyword];
      if (pageId === undefined) {
        pageId = linkMap[match.keyword.toLowerCase()];
      }
      
      // Only render as link if pageId is found
      if (pageId !== undefined && pageId !== null) {
        elements.push(
          <button
            key={`link-${idx}-${match.index}`}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleLinkClick(pageId, match.keyword);
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onMouseUp={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="text-accent hover:text-accent/80 underline underline-offset-2 decoration-accent/50 hover:decoration-accent transition-all duration-200 cursor-pointer font-medium"
          >
            {match.keyword}
          </button>
        );
      } else {
        // No link found, render as plain text
        elements.push(
          <span key={`no-link-${idx}`}>{match.keyword}</span>
        );
      }

      lastIndex = match.index + match.length;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      elements.push(
        <span key="text-end">{text.substring(lastIndex)}</span>
      );
    }

    return elements.length > 0 ? elements : <span>{text}</span>;
  };

  return <>{renderTextWithLinks()}</>;
}
