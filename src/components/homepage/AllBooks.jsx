import { Star } from 'lucide-react';
import React, { use } from 'react';
import BookCard from '../ui/BookCard';

const booksPromise = fetch('/booksData.json').then(res => res.json());

const AllBooks = () => {
    const books = use(booksPromise);

    return (
        <div className='my-25 container mx-auto work-sans'>
            <h2 className='mb-9 text-center  text-4xl font-bold playfair-display'>Books</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-y-6 justify-items-center '>

            {
                books.map(book => {
                    return (
                        <BookCard key={book.bookId} book={book}></BookCard>
                )
            })
        }
        </div>

        </div>
    );
};

export default AllBooks;