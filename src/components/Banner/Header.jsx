import React from 'react';

const Header = () => {
    return (
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-8 rounded-lg">
  <h1 className="text-[30px] font-bold mb-5">Trusted By Millions, Built For You</h1>
  <div className="grid grid-cols-3 gap-5">
    <div>
      <p className="text-[20px] font-semibold">Total Downloads</p>
      <p className="text-[38px] font-bold">56.9M</p>
      <p className="text-sm">21% More Than Last Month</p>
    </div>
    <div>
      <p className="text-[23px] font-semibold">Total Reviews</p>
      <p className="text-[40px] font-bold">1.5M</p>
      <p className="text-sm">45% More Than Last Month</p>
    </div>
    <div>
      <p className="text-[20px] font-semibold">Active Apps</p>
      <p className="text-[36px] font-bold">172+</p>
      <p className="text-sm">47 More Will Launch</p>
    </div>
  </div>
</div>

    );
};

export default Header;