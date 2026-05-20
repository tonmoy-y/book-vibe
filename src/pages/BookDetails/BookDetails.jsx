import React, { use, useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../context/BookProvider';
// const booksPromise = fetch('/booksData.json').then(res => res.json());



const BookDetails = () => {

    const {id} = useParams();
    const books = useLoaderData();
    const expectedBook = books.find(book => book.bookId == id);

    const bookContext = useContext(BookContext);
    const { handleRead, setStoredBooks, storedBooks , handleWishList } = bookContext;




    return (
       <div className='container mx-auto p-2 grid grid-cols-1 md:grid-cols-2 gap-6 work-sans mb-20'>
        {/* images */}
        <div> 
            <div className='bg-gray-100 p-7 h-full flex items-center justify-center rounded-xl'>
                <img src={expectedBook.image} alt={expectedBook.bookName} className='max-w-2xs'/>
            </div>
        </div>
        {/* details  */}
        <div className='space-y-4 ml-5'>
            <h2 className='text-4xl font-bold playfair-display'>{expectedBook.bookName}</h2> <br />
            <p className='text-xl'>By: {expectedBook.author}</p>
            <hr className='border border-gray-200' />
            <p className='text-xl'>{expectedBook.category}</p>
            <hr className='border border-gray-200' />
            <p><span className='font-bold'>Review:</span> {expectedBook.review} </p>

            <div className="card-actions justify-start mt-4 gap-3"> 
            <p className='font-bold'>Tag:</p>
      {
          expectedBook.tags.map(tag => <div key={tag} className="badge rounded-full bg-[#23BE0A]/5 text-[#23BE0A]"><span className='font-medium'>#{tag}</span></div>)
        }
        </div>
        <hr className='border border-gray-200' />
        <table>
    <tbody>
      <tr className=''>
        <td className=' py-2'>Number of Pages:</td>
        <td className='font-semibold py-2 pl-10'>{expectedBook.totalPages}</td>
      </tr>
      <tr className=''>
        <td className=' py-2'>Publisher:</td>
        <td className='font-semibold py-2 pl-10'>{expectedBook.publisher}</td>
      </tr>
      <tr className=''>
        <td className=' py-2'>Year of Publishing:</td>
        <td className='font-semibold py-2 pl-10'>{expectedBook.yearOfPublishing}</td>
      </tr>
      <tr className=''>
        <td className=' py-2'>Rating:</td>
        <td className='font-semibold py-2 pl-10'>{expectedBook.rating}</td>
      </tr>
    </tbody>
        </table>
        <div className='flex gap-4'>
            <button onClick={() => handleRead(expectedBook.bookId)} className='btn btn-outline btn-accent p-5'><span className='text-black'>Read</span></button>
            <button onClick={() => handleWishList(expectedBook.bookId)} className='btn btn-secondary  p-5'>Wishlist</button>
        </div>
        </div>
       </div>
    );
};

export default BookDetails;