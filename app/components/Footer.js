import React from "react";

const Footer = () => {
  return (
    <>
      <div className="flex md:flex-row flex-col md:justify-around md:ml-0 ml-5 gap-5 pt-20">
        <h1 className="text-[50px] underline text-[#AB0782] ">Email</h1>
        <h1 className="text-[50px] underline text-[#AB0782]">Behance</h1>
        <h1 className="text-[50px] underline text-[#0034AD]">LinkedIn</h1>
      </div>
      <div className="text-[28px] pt-37 ml-5">
        © Sarah Chen 2025 All <br className="block md:hidden" /> Rights Reserved
      </div>
    </>
  );
};

export default Footer;
