import { IAuthor } from "./authorType";

export interface IBook {
  id?: string;
  title: string;
  authorId: string;
  author?: IAuthor;
}

export interface AddBook {
  title: string;
  authorId: string;
}

export interface DeleteBookVars {
  id: string | undefined;
}

export interface DeleteBookData {
  deleteBook: string; 
}

export interface AddBookData {
  addBook: IBook; 
} 

export interface AddBookVars {
  title: string;  
  authorId: string;
}
