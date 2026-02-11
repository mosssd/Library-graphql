import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { connectDB } from '@/lib/db';
import { BookModel } from '@/models/BookModel';
import { AddBook } from '@/types/bookType';
import { AuthorModel } from '@/models/AuthorModel';

const typeDefs = `#graphql
  type Author {
    id: ID
    name: String
    books: [Book]
  }

  type Book {
    id: ID
    title: String
    author: Author
  }

  type Query {
    getBooks: [Book]
    getAuthors: [Author]
  }

  type Mutation {
    addBook(title: String!, authorId: ID!): Book
    deleteBook(id: ID!): String
    addAuthor(name: String!): Author
  }
`;

const resolvers = {
  Book: {
    author: async (parent: any) => {
      await connectDB();
      return await AuthorModel.findById(parent.authorId);
    }
  },

  Author: {
    books: async (parent: any) => {
      await connectDB();
      return await BookModel.find({ authorId: parent.id });
    }
  },

  Query: {
    getBooks: async () => {
      await connectDB();
      return await BookModel.find();
    },

    getAuthors: async () => {
      await connectDB();
      return await AuthorModel.find();
    }
  },
  Mutation: {
    addBook: async (_:unknown, { title, authorId }: AddBook) => {
      await connectDB();
      return await BookModel.create({ title, authorId });
    },
    deleteBook: async (_: unknown, { id }: { id: string }) => {
      await connectDB();
      await BookModel.findByIdAndDelete(id);
      return "Book deleted successfully";
    },
    addAuthor: async (_: any, { name }: { name: string }) => {
      await connectDB();
      return await AuthorModel.create({ name });
},
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
const handler = startServerAndCreateNextHandler(server);

export { handler as GET, handler as POST };