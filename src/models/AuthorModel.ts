import mongoose, { Schema, Document } from 'mongoose';
import { IAuthor } from '@/types/authorType';

export interface IAuthorDocument extends IAuthor, Document {}

const AuthorSchema = new Schema({
  name: { type: String, required: true },
}, { versionKey: false });

export const AuthorModel = mongoose.models.Author || mongoose.model<IAuthorDocument>("Author", AuthorSchema);