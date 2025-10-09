import React from 'react';
import NabLogo from "../../assets/logo.png"
const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a className='text-[15px] text-black hover:text-[#9F62F2]'>Home</a></li>
                            <li>
                                <a className='text-[15px] text-black hover:text-[#9F62F2]'>Apps</a>
                            
                            
                            </li>
                            <li> <a className='text-[15px] text-black hover:text-[#9F62F2]'>Installation</a>
                            </li>
                        </ul>
                    </div>
                    
                    <a className="btn btn-ghost text-[18px] font-bold text-[#9F62F2]" > <img className='w-8 h-8 mr-[-6px]' src={NabLogo} alt=" logo png" />HERO.IO</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                         <li><a className='text-[18px] text-black hover:text-[#9F62F2]'>Home</a></li>

                        <li className='text-[18px] text-black hover:text-[#9F62F2]'>
                                <summary className=''>Apps</summary>
                    
                            
                        </li>
                        <li className='text-[18px] text-black hover:text-[#9F62F2]'><a>Installation</a></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn  text-[16px] p-[12px, 16px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-4 rounded-md">Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;