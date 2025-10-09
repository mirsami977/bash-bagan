import React from 'react';
import ERrorp from "../../assets/error-404.png"
const Errors = () => {
    return (
        
        <>
            <div className=' max-w-2/5 m-auto'>
                <img src={ERrorp} alt="" />
            </div>
            <h1 className='font-bold text-[48px]'>Oops, page not found!</h1>
            <p className='text-[20px] text-gray-400'>The page you are looking for is not available.</p> <br />
            <button className="btn text-[16px] p-[12px, 16px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-4 rounded-md">Go Back!</button>

        </>
    );
};

export default Errors;