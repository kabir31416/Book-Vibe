import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const Cards = ({bookData}) => {
    return (
        <Link to={`/bookDetails/${bookData.bookId}`} className=" bg-white rounded-3xl border border-gray-100 p-4 shadow-sm font-sans">
          {/* Book Image Section */}
          <div className="bg-[#f0f0f0] rounded-2xl flex justify-center items-center py-10 px-6 mb-6">
            <img 
              src={bookData.image} 
              alt={bookData.title}
              className="h-56 object-contain shadow-2xl rotate-1" 
            />
          </div>

          {/* Tags */}
          <div className="flex gap-2 mb-4">
            {bookData.tags.map((tag, index) => (
              <span 
                key={index} 
                className="px-4 py-1.5 bg-[#f2fdf4] text-[#22c55e] text-sm font-medium rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Book Details */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">
              {bookData.title}
            </h2>
            <p className="text-gray-600 font-medium">
              By : {bookData.author}
            </p>
          </div>

          {/* Divider */}
          <div className="my-5 border-t border-dashed border-gray-200"></div>

          {/* Footer (Fiction & Rating) */}
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium text-lg">
              {bookData.category}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-gray-800 font-semibold text-lg">
                {bookData.rating}
              </span>
              <Star className="w-5 h-5 text-gray-400 cursor-pointer" />
            </div>
          </div>
    </Link>
    );
};

export default Cards;