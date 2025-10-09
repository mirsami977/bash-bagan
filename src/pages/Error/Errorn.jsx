import React from 'react';
import NotFError from "../../assets/App-Error.png"
const Errorn = () => {
    return (
        <div>
          
                      <div className=' max-w-2/5 m-auto'>
                          <img src={NotFError} alt="" />
                      </div>
                      <h1 className='font-bold text-[48px]'>OPPS!! APP NOT FOUND</h1>
                      <p className='text-[20px] text-gray-400'>The App you are requesting is not found on our system.  please try another apps</p> <br />
                      <button className="btn text-[16px] p-[12px, 16px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-4 rounded-md">Go Back!</button>
            
        </div>
    );
};

export default Errorn;