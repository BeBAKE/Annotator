import React, { useState, useEffect } from 'react';
import { useRecoilState } from 'recoil';
import { useParams } from 'react-router-dom';
import { SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { Card } from '@/components/ui/card';
import { PDFViewer } from '@/components/pdf/PDFViewer';
import { pdfAPI, highlightAPI } from '@/services/api';
import { pdfsAtom, currentPDFAtom, highlightsAtom } from '@/store/pdf';
import { CreateHighlightRequest, UpdateHighlightRequest } from '@/types';
import { FileText } from 'lucide-react';

export const PDFReader: React.FC = () => {
  const { pdfId } = useParams<{ pdfId: string }>();
  const [pdfs] = useRecoilState(pdfsAtom);
  const [currentPDF, setCurrentPDF] = useRecoilState(currentPDFAtom);
  const [highlights, setHighlights] = useRecoilState(highlightsAtom);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (pdfId) {
      loadPDFAndHighlights();
    }
  }, [pdfId]);

  useEffect(() => {
    if (currentPDF) {
      loadHighlights(currentPDF.uuid);
    }
  }, [currentPDF]);

  const loadPDFAndHighlights = async () => {
    if (!pdfId) return;

    try {
      setLoading(true);

      const pdf = pdfs.find(p => p.uuid === pdfId);
      if (pdf) {
        setCurrentPDF(pdf);
        const response = await highlightAPI.getByPDF(pdfId);
        setHighlights(response);
      } else {
        const response = await pdfAPI.getList();
        const foundPDF = response.pdfs.find(p => p.uuid === pdfId);
        if (foundPDF) {
          setCurrentPDF(foundPDF);
          const highlightResponse = await highlightAPI.getByPDF(pdfId);
          setHighlights(highlightResponse);
        }
      }
    } catch (error) {
      console.error('Failed to load PDF:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadHighlights = async (pdfUuid: string) => {
    try {
      const response = await highlightAPI.getByPDF(pdfUuid);
      setHighlights(response);
    } catch (error) {
      console.error('Failed to load highlights:', error);
    }
  };

  const handleHighlightCreate = async (highlightData: CreateHighlightRequest) => {
    try {
      const newHighlight = await highlightAPI.create(highlightData);
      setHighlights(prev => [...prev, newHighlight]);
    } catch (error) {
      console.error('Failed to create highlight:', error);
    }
  };

  const handleHighlightUpdate = async (id: string, updateData: UpdateHighlightRequest) => {
    try {
      const updatedHighlight = await highlightAPI.update(id, updateData);
      setHighlights(prev => prev.map(h =>
        h._id === id ? updatedHighlight : h
      ));
    } catch (error) {
      console.error('Failed to update highlight:', error);
    }
  };

  const handleHighlightDelete = async (id: string) => {
    try {
      await highlightAPI.delete(id);
      setHighlights(prev => prev.filter(h => h._id !== id));
    } catch (error) {
      console.error('Failed to delete highlight:', error);
    }
  };

  return (
    <>
      <AppSidebar />
      <SidebarInset className='bg-dark-primary'>
        <header className="flex h-16 shrink-0 items-center gap-2 bg-dark-primary text-white">
          <div className="flex items-center gap-2 px-4">
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6" />
              <h1 className="text-lg font-semibold">PDF Reader</h1>
            </div>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 pt-10 m-2 rounded-xl bg-dark-secondary-1 max-h-[calc(100vh-82px)] overflow-hidden">
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <Card className="h-96 w-full max-w-md flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-gray-500">Loading PDF...</p>
                </div>
              </Card>
            </div>
          ) : currentPDF ? (
            <div className="flex-1 flex justify-center overflow-hidden">
              <div className="w-full max-w-6xl">
                <PDFViewer
                  pdfUrl={`http://localhost:5500/uploads/${currentPDF.filename}`}
                  pdfUuid={currentPDF.uuid}
                  highlights={highlights}
                  onHighlightCreate={handleHighlightCreate}
                  onHighlightUpdate={handleHighlightUpdate}
                  onHighlightDelete={handleHighlightDelete}
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <Card className="h-96 w-full max-w-md flex items-center justify-center bg-dark-secondary-1 border-none">
                <div className="text-center">
                  <FileText className="h-16 w-16 text-gray-100 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">
                    {pdfId ? 'PDF Not Found' : 'No PDF Selected'}
                  </h3>
                  <p className="text-gray-400">
                    {pdfId
                      ? 'The requested PDF could not be found or loaded.'
                      : 'Select a PDF from your library to start reading and annotating'
                    }
                  </p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </SidebarInset>
    </>
  );
};
