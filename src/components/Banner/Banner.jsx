import React from 'react';
import BanImg from "../../assets/hero.png"
const Banner = () => {
    return (
        < div className='bg-[#FFFFFF] '>


            < h1 className=' text-[72px] font-bold '>We Build <br/>
                <span className='text-[#9F62F2] p-2 '> Productive </span>Apps</h1>
                <p>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br/>Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

                 <button className="btn m-8 ">Google Play</button>  
                <button className="btn  ">App Store</button>
                
            <div>
                <img className=' ' src={BanImg} alt="" />
            </div>

        </div>
    );
};

export default Banner;