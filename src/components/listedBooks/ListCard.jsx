import { MapPin, StickyNote, Users } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const ListCard = ({ book }) => {
    return (
        <div className='container mx-auto work-sans flex items-center gap-6 mb-6 p-3 border border-gray-300 rounded-lg'>
            {/* picture  */}
            <div className='max-w-57.5 max-h-57.5 md:p-12 bg-gray-200'> 
                <img src={book.image} alt={book.bookName} className='w-full md:w-25'/>
            </div>
            {/* details  */}
            <div className='w-full'>
                <h2 className='playfair-display text-2xl font-bold mb-3'>{book.bookName}</h2>
                <p>By: {book.author}</p>
                {/* tags only */}
                   <div className="card-actions justify-start mt-4 gap-3"> 
            <p className='font-bold'>Tag:</p>
      {
          book.tags.map(tag => <div key={tag} className="badge rounded-full bg-[#23BE0A]/5 text-[#23BE0A]"><span className='font-medium'>#{tag}</span></div>)
        }
        
            <p className='flex items-center gap-2.5 ml-4 text-[#131313]/80'> <span><MapPin size={16} /></span> Year of Publishing: {book.yearOfPublishing}</p>
        </div>
     
     <div className='flex items-center gap-3 my-3 text-[#131313]/60'>
        <p className='flex items-center gap-2.5'><Users size={16} /> Publisher: {book.publisher} </p>
        <p className='flex items-center gap-2.5 ml-4'><StickyNote size={16} /> Page: {book.totalPages} </p>
     </div>
             <hr className='border border-gray-200' />

             <div className='flex flex-wrap items-center md:max-h-10 mt-4 gap-6'>
                <p className='bg-[#328EFF]/15 text-[#328EFF] py-2 px-4 rounded-full '> Category: {book.category}</p>
                <p className='bg-[#FFAC33]/15 text-[#FFAC33] py-2 px-4 rounded-full '> Rating: {book.rating}</p>
                <Link to={`/details/${book.bookId}`} > <button className='btn rounded-full bg-[#23BE0A] text-white hover:bg-[#1e9d08] '>View Details</button> </Link>
             </div>

            </div>
          
        </div>
    );
};

export default ListCard;