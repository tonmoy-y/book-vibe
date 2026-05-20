import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router';

const BookCard = ({ book }) => {
    return (
         <Link to={`/details/${book.bookId}`} className="card bg-base-100 w-96  border border-base-300 rounded-2xl p-5 cursor-pointer">
  <figure>
<div className='bg-gray-200 h-57.5 w-81.5 flex items-center justify-center rounded-xl'>
        <img
      src={book.image}
      alt={book.bookName} className='w-25'/>
      <p></p>
</div>
  </figure>
    <div className="card-actions justify-start mt-4 gap-3">
      {
        book.tags.map(tag => <div key={tag} className="badge rounded-full bg-[#23BE0A]/5 text-[#23BE0A]">{tag}</div>)
      }
     
    </div>
  <div className="mt-4 space-y-4 flex flex-col flex-1 ">
    <h2 className="card-title playfair-display text-2xl">{book.bookName}
    </h2>
    <div className='flex flex-col flex-1 space-y-4 '>
      <div className='flex-1'></div>
        <p className='font-normal'>By: {book.author}</p>
      <hr  className='border-dashed border-gray-300'/>
    <div className='flex flex-1 items-center justify-between text-sm text-gray-500'>

        <p className=''>{book.category}</p>
        <p className='text-[16px] flex gap-1 items-center'>{book.rating} <Star size={17}></Star> </p>
    </div>
    </div>
  </div>
</Link>
    );
};

export default BookCard;