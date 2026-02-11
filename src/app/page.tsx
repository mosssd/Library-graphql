import AddBookForm from "@/components/AddBookForm";
import BookList from "@/components/BookList";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold mb-2">My Library</h1>
      </header>

      <section>
        <AddBookForm />
        <div className="flex justify-between items-center mb-6">
          <Link 
            href="/authors" 
            className=" text-indigo-600 hover:underline"
          >
            Author →
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">รายการหนังสือทั้งหมด</h2>
        <BookList />
      </section>
      
    </div>
  );
}