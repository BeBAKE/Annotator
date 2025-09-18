import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { highlightAPI } from '@/services/api';
import { Highlight, CreateHighlightRequest, UpdateHighlightRequest } from '@/types';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, PencilLine } from 'lucide-react';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import "./styles.css"

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;


interface PDFViewerProps {
  pdfUrl: string;
  pdfUuid: string;
  highlights?: Highlight[];
  onHighlightCreate?: (highlight: CreateHighlightRequest) => void;
  onHighlightUpdate?: (id: string, highlight: UpdateHighlightRequest) => void;
  onHighlightDelete?: (id: string) => void;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({
  pdfUrl,
  pdfUuid,
  highlights = [],
  onHighlightCreate,
  onHighlightDelete,
}) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedText, setSelectedText] = useState<string>('');
  const [selectionRect, setSelectionRect] = useState<DOMRect | null>(null);
  const [pageHighlights, setPageHighlights] = useState<Highlight[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});


  useEffect(() => {
    const currentPageHighlights = highlights.filter(h => h.pageNumber === currentPage);
    setPageHighlights(currentPageHighlights);
    setIsLoading(false)
  }, [highlights, currentPage]);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setIsLoading(false);
  }, []);

  const onDocumentLoadError = useCallback((error: Error) => {
    console.error('PDF load error:', error);
    setIsLoading(false);
  }, []);

  const handleTextSelection = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.toString().trim() === '') {
      setSelectedText('');
      setSelectionRect(null);
      return;
    }

    const text = selection.toString().trim();
    setSelectedText(text);

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const pageElement = pageRefs.current[currentPage];

    if (pageElement) {
      const pageRect = pageElement.getBoundingClientRect();
      const relativeRect = new DOMRect(
        rect.left - pageRect.left,
        rect.top - pageRect.top,
        rect.width,
        rect.height
      );
      setSelectionRect(relativeRect);
    }
  }, [currentPage]);

  const handleCreateHighlight = useCallback(async () => {
    if (!selectedText || !selectionRect) return;

    const highlightData: CreateHighlightRequest = {
      pdfUuid,
      pageNumber: currentPage,
      text: selectedText,
      boundingBox: {
        x: selectionRect.x,
        y: selectionRect.y,
        width: selectionRect.width,
        height: selectionRect.height,
      },
      color: '#ffff00',
    };

    try {
      await highlightAPI.create(highlightData);
      if (onHighlightCreate) {
        onHighlightCreate(highlightData);
      }

      window.getSelection()?.removeAllRanges();
      setSelectedText('');
      setSelectionRect(null);
    } catch (error) {
      console.error('Failed to create highlight:', error);
    }
  }, [selectedText, selectionRect, pdfUuid, currentPage, onHighlightCreate]);



  const renderHighlight = (highlight: Highlight) => {
    const { boundingBox, color = '#ffff00' } = highlight;

    return (
      <div
        key={highlight._id}
        className="highlight-overlay absolute pointer-events-auto cursor-pointer group"
        style={{
          left: `${boundingBox.x}px`,
          top: `${boundingBox.y}px`,
          width: `${boundingBox.width}px`,
          height: `${boundingBox.height}px`,
          backgroundColor: `${color}40`,
          border: `1px solid ${color}`,
          zIndex: 1000,
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (onHighlightDelete) {
            onHighlightDelete(highlight._id);
          }
        }}
        title={`Click to delete: ${highlight.text}`}
      >
        <div className="absolute -top-8 left-0 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          {highlight.text}
          <div className="absolute top-full left-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
        </div>
      </div>
    );
  };

  const goToPrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    setCurrentPage(prev => Math.min(numPages, prev + 1));
  };

  const zoomIn = () => {
    setScale(prev => Math.min(3.0, prev + 0.2));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(0.4, prev - 0.2));
  };

  const resetZoom = () => {
    setScale(1.0);
  };

  if (isLoading) {
    return (
      <Card className="w-full h-96 flex items-center justify-center bg-dark-secondary-1 border-none">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className='text-white'>Loading PDF...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full" id='PDFViewerCard'>
      <CardContent className="p-0">
        
        <div className="flex items-center justify-between p-4 border-b bg-gray-100 rounded-xl shadow-full">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={goToPrevPage}
              disabled={currentPage <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">
              {currentPage} of {numPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage >= numPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleCreateHighlight}
              className="bg-yellow-500 hover:bg-yellow-600"
            >

              <PencilLine className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={zoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">{Math.round(scale * 100)}%</span>
            <Button variant="outline" size="sm" onClick={zoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={resetZoom}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        
        <div
          id='pdfViewerDiv'
          ref={containerRef}
          className="pdf-viewer max-h-[calc(100vh-180px)] overflow-y-auto"
          onMouseUp={(e) => {
            
            if (!(e.target as HTMLElement).closest('.highlight-overlay')) {
              handleTextSelection();
            }
          }}
        >
          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
          >
            <div className="relative ">
              <Page
                pageNumber={currentPage}
                scale={scale}
                className="pdf-page"
                inputRef={(ref) => {
                  pageRefs.current[currentPage] = ref;
                }}
              />

              
              {pageHighlights.map(renderHighlight)}
            </div>
          </Document>
        </div>
      </CardContent>
    </Card>
  );
};
