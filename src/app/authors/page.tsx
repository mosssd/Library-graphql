"use client";

import { useQuery } from "@apollo/client/react";
import { GET_AUTHORS } from "@/graphql/queries";
import { IAuthor } from "@/types/authorType";
import Link from "next/link";

export default function AuthorsPage() {
  const { data, loading, error } = useQuery<{ getAuthors: IAuthor[] }>(GET_AUTHORS);

  if (loading) return <p className="text-center p-10">Loading...</p>;
  if (error) return <p className="text-red-500 text-center p-10">Error: {error.message}</p>;

  return (
    <main className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Authors</h1>
        <Link href="/" className="text-indigo-600 hover:underline">← Back</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data?.getAuthors.map((author) => (
          <div key={author.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-indigo-700 mb-4">{author.name}</h2>
            
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-400 uppercase">Books:</p>
              <ul className="list-disc ml-5 space-y-1">
                {author.books && author.books.length > 0 ? (
                  author.books.map((book) => (
                    <li key={book.id} className="text-gray-600">{book.title}</li>
                  ))
                ) : (
                  <li className="text-gray-400 italic">ยังไม่มีผลงานในระบบ</li>
                )}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}