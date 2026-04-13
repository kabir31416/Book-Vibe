import React, { use } from 'react';
import Cards from './Cards';


const bookPromise = fetch("/booksData.json").then(res => res.json());


const AllBooks = () => {

    const books = use(bookPromise);
    console.log(books)

    return (
        <div className='container mx-auto'>
            <h1 className='font-extrabold text-center text-3xl py-5'>Books</h1>

            <div className='grid grid-cols-4 gap-4'>
                {
                books.map( bookData => <Cards key={bookData.bookId} bookData={bookData}></Cards>)
                }
            </div>

        </div>
    );
};

export default AllBooks;