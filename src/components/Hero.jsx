import React from "react";
const Hero = () => {
  return (
    <div className="flex gap-10 justify-self-center">
      <div className="self-center">
        <img className="h-55 w-45" src="/image1.png" alt="" />
        <button className="self-center bg-blue-500 w-30 h-12 mt-5 rounded-4xl text-white text-2xl">Start</button>
      </div>

      <div className="">
        <img className="h-55 w-45" src="/image2.png" alt="" />
        <button className="bg-red-950 w-30 h-12 mt-5 rounded-4xl text-white text-2xl">Scale</button>
      </div>

      <div className="">
        <img className="h-55 w-45" src="/image3.png" alt="" />
        <button className="bg-green-950 w-30 h-12 mt-5 rounded-4xl text-white text-2xl">Succeed</button>
      </div>
    </div>
  );
};

export default Hero;
