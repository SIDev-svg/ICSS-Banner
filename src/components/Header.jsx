import React from "react";

const Header = () => {
  return (
    <div className="w-500 justify-self-center mt-10">
      <div className="flex h-10 justify-self-center gap-8">
        <img src="/germanLogo.png" alt="" />
        <img src="/gizLogo.png" alt="" />
        <img src="/gopaLogo.png" alt="" />
        <img src="/nhubLogo.png" alt="" />
      </div>

      <div className="flex h-15 justify-self-center mt-8 mb-5">
        <img src="/smedanLogo.png" alt="" />
        <img src="/kbsLogo.png" alt="" />
      </div>
    </div>
  );
};

export default Header;
