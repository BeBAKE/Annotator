import { Request, Response } from 'express';
import Highlight from '../models/Highlight';
import PDF from '../models/PDF';
import {
  ApiResponse,
  CreateHighlightRequest,
  UpdateHighlightRequest
} from '../types';

export const createHighlight = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const highlightData: CreateHighlightRequest = req.body;

    const pdf = await PDF.findOne({
      uuid: highlightData.pdfUuid,
      uploadedBy: user._id
    });

    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found or access denied'
      } as ApiResponse);
    }

    const highlight = new Highlight({
      ...highlightData,
      userId: user._id
    });

    await highlight.save();

    return res.status(201).json({
      success: true,
      message: 'Highlight created successfully',
      data: highlight
    } as ApiResponse);

  } catch (error) {
    console.error('Create highlight error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create highlight',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const getHighlights = async (req: Request, res: Response) => {
  try {
    const { pdfUuid } = req.params;
    const user = (req as any).user;

    const pdf = await PDF.findOne({
      uuid: pdfUuid,
      uploadedBy: user._id
    });

    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found or access denied'
      } as ApiResponse);
    }

    const highlights = await Highlight.find({
      pdfUuid,
      userId: user._id
    }).sort({ pageNumber: 1, createdAt: 1 });

    return res.json({
      success: true,
      message: 'Highlights retrieved successfully',
      data: highlights
    } as ApiResponse);

  } catch (error) {
    console.error('Get highlights error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve highlights',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const updateHighlight = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData: UpdateHighlightRequest = req.body;
    const user = (req as any).user;

    const highlight = await Highlight.findOne({
      _id: id,
      userId: user._id
    });

    if (!highlight) {
      return res.status(404).json({
        success: false,
        message: 'Highlight not found or access denied'
      } as ApiResponse);
    }

    Object.assign(highlight, updateData);
    await highlight.save();

    return res.json({
      success: true,
      message: 'Highlight updated successfully',
      data: highlight
    } as ApiResponse);

  } catch (error) {
    console.error('Update highlight error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update highlight',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const deleteHighlight = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;

    const highlight = await Highlight.findOne({
      _id: id,
      userId: user._id
    });

    if (!highlight) {
      return res.status(404).json({
        success: false,
        message: 'Highlight not found or access denied'
      } as ApiResponse);
    }

    await Highlight.findByIdAndDelete(id);

    return res.json({
      success: true,
      message: 'Highlight deleted successfully'
    } as ApiResponse);

  } catch (error) {
    console.error('Delete highlight error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete highlight',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const getHighlight = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;

    const highlight = await Highlight.findOne({
      _id: id,
      userId: user._id
    });

    if (!highlight) {
      return res.status(404).json({
        success: false,
        message: 'Highlight not found or access denied'
      } as ApiResponse);
    }

    return res.json({
      success: true,
      message: 'Highlight retrieved successfully',
      data: highlight
    } as ApiResponse);

  } catch (error) {
    console.error('Get highlight error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve highlight',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};
