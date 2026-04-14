import React, { use } from 'react';
import { useParams } from 'react-router';


const bookPromise = fetch("/booksData.json").then(res => res.json());

const Bookpage = () => {
    
    const books = use(bookPromise);
    const params = useParams()

    const getBook = books.find( book=> book.bookId == params.id)

    console.log(getBook);

    return (
        <div className='container mx-auto py-5'>
            <div className='flex'>
                <div className="bg-gray-100 rounded-2xl flex justify-center items-center py-10 px-6 mb-6 md:w-1/2 ">
                <img src={getBook.image} className="object-contain shadow-xl rounded-2xl" />
                </div>

                <div className='flex gap-4 flex-col md:w-1/2 px-12'>
                    <h1 className='font-bold text-5xl'>{getBook.bookName}</h1>
                    <p className='text-xl font-medium text-gray-600'>By <span>{getBook.author}</span></p>

                    <div className='h-px bg-gray-400'></div>
                    <p className='text-xl font-medium text-gray-600'>{getBook.category}</p>
                    <div className='h-px bg-gray-400'></div>
                    <p className='text-[16px] font-medium  text-gray-700'>Review: <span className='text-[16px] text-gray-500'>{getBook.review}</span></p>

                    <h6 className='text-xl font-medium text-gray-600'>Tag:  
                        {getBook.tags.map((tag, index) => (
                            <span key={index} className="px-4 mr-3 py-1.5 bg-[#f2fdf4] text-[#22c55e] text-sm font-medium rounded-full"> {tag} </span>
                            ))}
                    </h6>

                    <div className='h-px bg-gray-400'></div>

                    <p>Number of Pages: <span className='font-bold'>{getBook.totalPages}</span></p>
                    <p>Publisher: <span className='font-bold'>{getBook.publisher}</span></p>
                    <p>Year of Publishing: <span className='font-bold'>{getBook.yearOfPublishing}</span></p>
                    <p>Rating: <span className='font-bold'>{getBook.rating}</span></p>

                    <div className='flex gap-4'>
                    <button className='btn'>Mark As Read</button>
                    <button className='btn btn-accent text-white'>Add To Wishlist</button>
                </div>

                </div>

            </div>
        </div>
    );
};

export default Bookpage;