"use client";

import { useQuery, useMutation } from "@apollo/client/react";
import { GET_BOOKS } from "@/graphql/queries";
import { DELETE_BOOK } from "@/graphql/mutations";
import { IBook, DeleteBookData,DeleteBookVars } from "@/types/bookType";

export default function BookList() {
  const { loading, error, data } = useQuery<{ getBooks: IBook[] }>(GET_BOOKS);
  const [deleteBook] = useMutation<DeleteBookData, DeleteBookVars>(DELETE_BOOK, {

    // update(cache, { data: { deleteBook } }, { variables }) {
    update(cache, _ , { variables }) { 
      if (!variables?.id) return;
    
      cache.modify({
        fields: {
          getBooks(existingBooks = [], { readField }) {
            return existingBooks.filter(
              (bookRef: any) => readField("id", bookRef) !== variables.id
            );
          },
        },
      });
    },
  });

  const handdleDelete = async (id: string | undefined) => {
    if (!id) return;
    
    if (!confirm("Are you sure?")) return;

    try {
      await deleteBook({ variables: { id } });
    } catch (err) {
      console.error(err);
    }
  }

  if (loading) return <div className="text-center p-5">Loading...</div>;
  if (error) return <div className="text-red-500 p-5">error ja{error.message}</div>;

  return (
    <div className="grid gap-4 mt-8">
      {data?.getBooks.map((book) => (
        <div key={book.id} className="flex justify-between items-center p-4 rounded-lg shadow border">
          <div>
            <h3 className="text-lg font-bold text-gray-800">{book.title}</h3>
            <p className="text-sm text-gray-500">Author: {book.author?.name}</p>
          </div>
          <button
            onClick={() => handdleDelete(book.id)}
            className="px-4 py-2 bg-red-50 text-red-600 rounded hover:bg-red-600 hover:text-white transition-colors"
          >
            Delete Book
          </button>
        </div>
      ))}
    </div>
  );
}