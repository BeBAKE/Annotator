import React, { useState, useEffect } from 'react';
import { useRecoilState } from 'recoil';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { pdfAPI } from '@/services/api';
import { pdfsAtom } from '@/store/pdf';
import { PDF } from '@/types';
import { formatFileSize, formatDate } from '@/lib/utils';
import {
  FileText,
  Trash2,
  Edit3,
  Search,
  Eye
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [pdfs, setPdfs] = useRecoilState(pdfsAtom);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingPDF, setEditingPDF] = useState<PDF | null>(null);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    loadPDFs();
  }, []);


  const loadPDFs = async () => {
    try {
      const response = await pdfAPI.getList();
      setPdfs(response.pdfs);
    } catch (error) {
      console.error('Failed to load PDFs:', error);
    }
  };

  const handlePDFSelect = (pdf: PDF) => {
    navigate(`/reader/${pdf.uuid}`);
  };

  const handleDeletePDF = async (pdf: PDF) => {
    if (!confirm(`Are you sure you want to delete "${pdf.originalName}"?`)) {
      return;
    }

    try {
      await pdfAPI.deletePDF(pdf.uuid);
      setPdfs(prev => prev.filter(p => p.uuid !== pdf.uuid));
    } catch (error) {
      console.error('Failed to delete PDF:', error);
      alert('Failed to delete PDF');
    }
  };

  const handleRenamePDF = async () => {
    if (!editingPDF || !newName.trim()) return;

    try {
      const updatedPDF = await pdfAPI.updatePDF(editingPDF.uuid, {
        originalName: newName.trim(),
      });

      setPdfs(prev => prev.map(p =>
        p.uuid === editingPDF.uuid ? updatedPDF : p
      ));

      setEditingPDF(null);
      setNewName('');
    } catch (error) {
      console.error('Failed to rename PDF:', error);
      alert('Failed to rename PDF');
    }
  };



  const filteredPDFs = pdfs.filter(pdf =>
    pdf.originalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <AppSidebar />
      <SidebarInset className='bg-dark-primary text-white'>
        <header className="flex h-16 shrink-0 items-center gap-2 w-full">
          <div className="flex items-center gap-2 px-4">
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6" />
              <h1 className="text-lg font-semibold">My Library</h1>
            </div>
          </div>
        </header>

        {/* My Library */}
        <div className="flex flex-1 flex-col gap-6 bg-dark-secondary-1 rounded-xl m-2 pt-10 px-20">
          {pdfs.length} PDF{pdfs.length !== 1 ? 's' : ''} uploaded
          <div className="w-full mx-auto">
            <div className="space-y-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search PDFs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-dark-secondary-3 text-gray-100 border-none rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPDFs.map((pdf) => (
                  <div
                    key={pdf.uuid}
                    className="p-4 rounded-lg cursor-pointer group bg-dark-secondary-2 border-none text-white"
                    onClick={() => handlePDFSelect(pdf)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="h-5 w-5 text-white flex-shrink-0" />
                          <p className="font-medium truncate text-sm">
                            {pdf.originalName}
                          </p>
                        </div>
                        <p className="text-xs text-gray-300">
                          {formatFileSize(pdf.fileSize)} • {formatDate(pdf.createdAt)}
                        </p>
                      </div>

                      <div className="flex gap-1 ml-2 ">
                        <Button
                          variant="ghost"
                          className='bg-neutral-700 hover:bg-neutral-600 hover:text-white'
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingPDF(pdf);
                            setNewName(pdf.originalName);
                          }}
                        >
                          <Edit3 className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          className='bg-neutral-700 hover:bg-neutral-600 hover:text-white'
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePDF(pdf);
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 mr-2 bg-neutral-700 hover:bg-neutral-600 hover:text-white border-none"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePDFSelect(pdf);
                        }}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Open
                      </Button>
                    </div>
                  </div>
                ))}

                {filteredPDFs.length === 0 && (
                  <div className="col-span-full">
                    <Card className="h-48 flex items-center justify-center bg-dark-secondary-1 border-none">
                      <div className="text-center">
                        <FileText className="h-12 w-12 text-gray-100 mx-auto mb-3" />
                        <h3 className="text-lg font-medium text-white mb-2">
                          {searchTerm ? 'No PDFs found' : 'No PDFs uploaded yet'}
                        </h3>
                        <p className="text-gray-400">
                          {searchTerm
                            ? 'Try adjusting your search terms'
                            : 'Upload your first PDF to get started'
                          }
                        </p>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {editingPDF && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Rename PDF</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">New Name</label>
                    <Input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Enter new name"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleRenamePDF} className="flex-1">
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditingPDF(null);
                        setNewName('');
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </SidebarInset>
    </>
  );
};
