import React, { use, useContext, useEffect, useState } from 'react';
import { BookContext } from '../../context/BookProvider';
import ListCard from './ListCard';

const booksPromise = fetch('/booksData.json').then(res => res.json());

const ListedWishList = ({ sortingType }) => {
    const books = use(booksPromise);
    const bookContext = useContext(BookContext);
            const {  wishList  } = bookContext;

             const [filteredReadList, setFilteredReadList] = useState(wishList);
                    // console.log(filteredReadList);
            
                useEffect(() => {
                     const fullBooks = wishList.map(storedBook => 
                    books.find(book => book.bookId == storedBook.bookId)
                );
                       if(sortingType) {
                        if(sortingType === 'pages') {
                            const sortedData = [...fullBooks].sort((a ,b ) => a.totalPages - b.totalPages);
                            // console.log(sortedData);
                            setFilteredReadList(sortedData);
                        }
                        else if(sortingType === 'rating') {
                              const sortedData = [...fullBooks].sort((a ,b ) => a.rating - b.rating);
                            setFilteredReadList(sortedData);
                        }
                       }
                }, [sortingType , wishList , books] )



        if(filteredReadList.length === 0){
            return (
                <div className='p-4'>
                    <h2 className='text-2xl font-bold text-center'>Your Wish List is empty</h2>
                </div>
            )
        }

    return (
        <div className='p-4'>
           {
            filteredReadList.map(wish => {
                const matchedBook = books.find(book => book.bookId === wish.bookId);
                // console.log(matchedBook);
                return (
                    <ListCard key={matchedBook.bookId} book={matchedBook} />
                )
            })
           }
        
        </div>
    );
};

export default ListedWishList;

