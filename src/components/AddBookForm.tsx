"use client";

import { useState } from "react";
import { useMutation , useQuery } from "@apollo/client/react";
import { ADD_BOOK } from "@/graphql/mutations";
import { GET_BOOKS , GET_AUTHORS} from "@/graphql/queries";
import { IBook } from "@/types/bookType";
import { IAuthor } from "@/types/authorType";
import { AddBookData, AddBookVars } from "@/types/bookType";

export default function AddBookForm() {
  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState(""); // เปลี่ยนจาก author (string) เป็น authorId

  // ดึงรายชื่อผู้แต่งมาทำ Dropdown
  const { data: authorData, loading: authLoading } = useQuery<{ getAuthors: IAuthor[] }>(GET_AUTHORS);

  const [addBook, { loading: addLoading }] = useMutation<AddBookData, AddBookVars>(ADD_BOOK, {
    update(cache, { data }) {
      if (!data?.addBook) return;
      
      const existingBooks = cache.readQuery<{ getBooks: IBook[] }>({ query: GET_BOOKS });
      if (existingBooks) {
        cache.writeQuery({
          query: GET_BOOKS,
          data: { getBooks: [...existingBooks.getBooks, data.addBook] },
        });
      }
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !authorId) return alert("กรุณาเลือกผู้แต่งและใส่ชื่อหนังสือ");

    try {
      await addBook({ variables: { title, authorId } });
      setTitle("");
      setAuthorId("");
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="ชื่อหนังสือ"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        
        {/* Dropdown เลือกผู้แต่ง */}
        <select 
          value={authorId} 
          onChange={(e) => setAuthorId(e.target.value)}
          className="flex-1 p-2 border rounded bg-white"
        >
          <option value="">เลือกผู้แต่ง...</option>
          {authorData?.getAuthors?.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={addLoading || authLoading}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          {addLoading ? "กำลังบันทึก..." : "บันทึก"}
        </button>
      </div>
    </form>
    </>
    
  );
}