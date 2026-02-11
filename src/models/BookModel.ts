import mongoose, { Schema, Document } from 'mongoose';
import { IBook } from '@/types/bookType';

export interface IBookDocument extends Omit<IBook, 'author'>, Document {}

const BookSchema = new Schema({
  title: { type: String, required: true },
  authorId: { type: Schema.Types.ObjectId, 
              ref: 'Author', 
              required: true }, 
}, { versionKey: false });

export const BookModel = mongoose.models.Book || mongoose.model<IBookDocument>("Book", BookSchema);