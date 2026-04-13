import React from 'react';
import HeroImg from '../assets/hero_img.jpg'

const Herosection = () => {
    return (
        <div className="hero my-12 mx-auto">
            <div className=' bg-gray-100 rounded-2xl p-8 gap-4 justify-between'>
                <div className="hero-content flex-col lg:flex-row-reverse">
                <img
                src={HeroImg}
                className='rounded-2xl'
                />
                <div className=''>
                <h1 className="text-5xl font-bold ">Books to freshen up <br></br> your bookshelf</h1>
                
                <button className="btn btn-success mt-10">View The List</button>
                </div>
            </div>
            </div>
        </div>
    );
};

export default Herosection;