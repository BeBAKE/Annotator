import mongoose, { Schema } from 'mongoose';
import { IHighlight } from '../types';

const boundingBoxSchema = new Schema({
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  width: { type: Number, required: true },
  height: { type: Number, required: true }
}, { _id: false });

const highlightSchema = new Schema<IHighlight>({
  pdfUuid: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  pageNumber: {
    type: Number,
    required: true,
    min: 1
  },
  text: {
    type: String,
    required: true,
    trim: true
  },
  boundingBox: {
    type: boundingBoxSchema,
    required: true
  },
  color: {
    type: String,
    default: '#ffff00'
  }
}, {
  timestamps: true
});

highlightSchema.index({ pdfUuid: 1, userId: 1, pageNumber: 1 });

export default mongoose.model<IHighlight>('Highlight', highlightSchema);
