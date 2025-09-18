export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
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

export interface PDF {
  _id: string;
  uuid: string;
  filename: string;
  originalName: string;
  fileSize: number;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface PDFUploadResponse {
  uuid: string;
  filename: string;
  originalName: string;
  fileSize: number;
  message: string;
}

export interface Highlight {
  _id: string;
  pdfUuid: string;
  userId: string;
  pageNumber: number;
  text: string;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color?: string;
  createdAt: string;
  updatedAt: string;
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

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

export interface PDFViewerState {
  currentPage: number;
  totalPages: number;
  scale: number;
  highlights: Highlight[];
  isHighlighting: boolean;
  selectedText: string;
  selectionRect: DOMRect | null;
}

export interface PDFViewerProps {
  pdfUrl: string;
  pdfUuid: string;
  highlights?: Highlight[];
  onHighlightCreate?: (highlight: CreateHighlightRequest) => void;
  onHighlightUpdate?: (id: string, highlight: UpdateHighlightRequest) => void;
  onHighlightDelete?: (id: string) => void;
}
