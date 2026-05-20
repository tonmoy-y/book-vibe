import React, { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { addToLocalDB, getFromLocalDB } from '../utils/localDB';

// eslint-disable-next-line react-refresh/only-export-components
export const BookContext = createContext();

const BookProvider = ({ children }) => {


const [storedBooks, setStoredBooks] = useState(() => getFromLocalDB("storedBooks"));
const [wishList, setWishList] = useState(() => getFromLocalDB("wishList"));

    useEffect( () => {
        const allReadList = getFromLocalDB("storedBooks");
// console.log(allReadList , "from local db man ");
  setStoredBooks(allReadList);
    }, [] )

        useEffect( () => {
        const allReadList = getFromLocalDB("wishList");
console.log(allReadList , "from local db man ");
  setWishList(allReadList);
    }, [] )


const handleRead = (id) => {
        // step 1 STORE BOOK ID
        // step 2 where to store local storage or database
        // step 3 array or collection 
        //step 4 if the book is already exists then show an alert or toast 
        //step if not then add the book in the array or collection 
        const isExistBook = storedBooks.find(book => book.bookId === id);
        if (isExistBook) {
            toast.error('Book is already Exists!');
        } else {
            addToLocalDB("storedBooks",id);
            setStoredBooks([...storedBooks, { bookId: id }]);
            toast.success('Book added to your reading list!');
        }
        console.log(storedBooks);
    };

const handleWishList = (id) => { 

    const isExistReadList = storedBooks.find(book => book.bookId === id);
    if (isExistReadList) {
        toast.info('Book is already in your reading list! ');
        return;
    }
    
    const isExistBook = wishList.find(book => book.bookId === id);
    if (isExistBook) {
        toast.error('Book is already in your wish list!');
    } else {
            addToLocalDB("wishList",id);
            setWishList([...wishList, { bookId: id }]);
            toast.success('Book added to your wish list!');
        }
        // console.log(wishList);
    };


    return (
      <BookContext.Provider value={{ storedBooks, handleRead , setStoredBooks , handleWishList, wishList, setWishList }}> 
        {children}
         </BookContext.Provider>
    );
};

export default BookProvider;