import React from 'react';
import HeroImg from '../../assets/pngwing_1.png';

const HomePage = () => {
    return (
        <div className='container mx-auto'>
            <div className="work-sans hero bg-base-200 py-20 rounded-lg">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={HeroImg}
      className="rounded-lg"
    />
    <div>
      <h1 className="text-5xl/relaxed font-bold mb-10 playfair-display">Books to freshen up your bookshelf</h1>
     
      <button className="btn bg-[#23BE0A] text-white rounded-lg">View The List</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default HomePage;