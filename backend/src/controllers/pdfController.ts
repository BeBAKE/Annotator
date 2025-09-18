import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';
import PDF from '../models/PDF';
import { ApiResponse, PDFUploadResponse } from '../types';

// const ensureUploadsDir = () => {
//   const uploadsDir = path.join(__dirname, '../../uploads');
//   if (!fs.existsSync(uploadsDir)) {
//     fs.mkdirSync(uploadsDir, { recursive: true });
//   }
//   return uploadsDir;
// };

export const uploadPDF = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No PDF file uploaded'
      } as ApiResponse);
    }

    const user = (req as any).user;
    const { originalname, filename, path: filePath, size } = req.file;

    const pdfUuid = uuidv4();

    const pdf = await PDF.create({
      uuid: pdfUuid,
      filename,
      originalName: originalname,
      filePath,
      fileSize: size,
      uploadedBy: user._id
    });

    const response: PDFUploadResponse = {
      uuid: pdfUuid,
      filename,
      originalName: originalname,
      fileSize: size,
      message: 'PDF uploaded successfully'
    };

    return res.status(201).json({
      success: true,
      message: 'PDF uploaded successfully',
      data: response
    } as ApiResponse<PDFUploadResponse>);

  } catch (error) {
    console.error('PDF upload error:', error);
    
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.error('Failed to clean up uploaded file:', unlinkError);
      }
    }

    return res.status(500).json({
      success: false,
      message: 'PDF upload failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const getUserPDFs = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const pdfs = await PDF.find({ uploadedBy: user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-filePath');

    const total = await PDF.countDocuments({ uploadedBy: user._id });

    return res.json({
      success: true,
      message: 'PDFs retrieved successfully',
      data: {
        pdfs,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / Number(limit)),
          totalItems: total,
          itemsPerPage: Number(limit)
        }
      }
    } as ApiResponse);

  } catch (error) {
    console.error('Get user PDFs error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve PDFs',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const getPDF = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const user = (req as any).user;

    const pdf = await PDF.findOne({ uuid, uploadedBy: user._id });
    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found'
      } as ApiResponse);
    }

    return res.json({
      success: true,
      message: 'PDF retrieved successfully',
      data: pdf
    } as ApiResponse);

  } catch (error) {
    console.error('Get PDF error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve PDF',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const updatePDF = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const { originalName } = req.body;
    const user = (req as any).user;

    const pdf = await PDF.findOne({ uuid, uploadedBy: user._id });
    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found'
      } as ApiResponse);
    }

    if (originalName) {
      pdf.originalName = originalName;
      await pdf.save();
    }

    return res.json({
      success: true,
      message: 'PDF updated successfully',
      data: pdf
    } as ApiResponse);

  } catch (error) {
    console.error('Update PDF error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update PDF',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const deletePDF = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const user = (req as any).user;

    const pdf = await PDF.findOne({ uuid, uploadedBy: user._id });
    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found'
      } as ApiResponse);
    }

    try {
      if (fs.existsSync(pdf.filePath)) {
        fs.unlinkSync(pdf.filePath);
      }
    } catch (fileError) {
      console.error('Failed to delete file:', fileError);
    }

    await PDF.findByIdAndDelete(pdf._id);

    return res.json({
      success: true,
      message: 'PDF deleted successfully'
    } as ApiResponse);

  } catch (error) {
    console.error('Delete PDF error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete PDF',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};
