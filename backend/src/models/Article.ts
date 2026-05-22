import mongoose, { Schema, Document } from 'mongoose';

/**
 * TypeScript interface representing an Article document.
 */
export interface IArticle extends Document {
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const articleSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Please add article content'],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt timestamps
  }
);

// Add text indexes for easy database text searching
articleSchema.index({ title: 'text', content: 'text', tags: 'text' });

export default mongoose.model<IArticle>('Article', articleSchema);
