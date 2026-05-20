import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
  const links = (
    <> 
    <li><NavLink to={"/"} className={({isActive}) => isActive?"border border-[#23BE0A] text-[#23BE0A]" : "" }>Home</NavLink></li>
      <li><NavLink to={"/books"} className={({isActive}) => isActive?"border border-[#23BE0A] text-[#23BE0A]" : "" }>Listed Books</NavLink></li>
      <li><NavLink to={"/pages-to-read"} className={({isActive}) => isActive?"border border-[#23BE0A] text-[#23BE0A]" : "" }>Pages to Read</NavLink></li>
    </>
  )
    return (
        <div className='work-sans container mx-auto'>
            <div className="navbar bg-base-100 ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-1">
      {links}
      </ul>
    
    
    </div>
    <Link to="/" className="btn btn-ghost text-xl">Book Vibe</Link>
  </div>
 

 {/* big screens  */}
  <div className="p-2 navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-3">
      {links}
    </ul>
  </div> 
  <div className="navbar-end gap-3 ">
    <a className="btn rounded-lg bg-[#23BE0A] text-white">Sign In</a>
    <a className="btn rounded-lg bg-[#59C6D2] text-white">Sign Up</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;