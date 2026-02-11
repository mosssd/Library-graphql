import { IBook } from "./bookType";

export interface IAuthor {
  id: string;
  name: string;
  books?: IBook[]; // สำหรับกรณีที่เราอยากดึงว่า "คนแต่งคนนี้ เขียนเล่มไหนบ้าง"
}

export interface AddAuthorArgs {
  name: string;
}