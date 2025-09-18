import mongoose, { Schema } from 'mongoose';
import { IPDF } from '../types';

const pdfSchema = new Schema<IPDF>({
  uuid: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  uploadedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

pdfSchema.index({ uploadedBy: 1, createdAt: -1 });

export default mongoose.model<IPDF>('PDF', pdfSchema);
