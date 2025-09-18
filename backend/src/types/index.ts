import { Request } from 'express';
import { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IUserRequest extends Request {
  user?: IUser;
}

export interface IPDF extends Document {
  _id: string;
  uuid: string;
  filename: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  uploadedBy: Schema.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
export interface IHighlight extends Document {
  _id: string;
  pdfUuid: string;
  userId: Schema.Types.ObjectId;
  pageNumber: number;
  text: string;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
}

export interface PDFUploadResponse {
  uuid: string;
  filename: string;
  originalName: string;
  fileSize: number;
  message: string;
}

export interface CreateHighlightRequest {
  pdfUuid: string;
  pageNumber: number;
  text: string;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color?: string;
}

export interface UpdateHighlightRequest {
  text?: string;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color?: string;
}
