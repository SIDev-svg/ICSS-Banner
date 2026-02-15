import { CircleCheck } from "lucide-react";
import { MapPin } from "lucide-react";
import { PhoneCallIcon } from "lucide-react";

const Boxes = () => {
  return (
    <div className="">
      <div className="flex justify-self-center gap-5 m-5  text-white text-center">
        <div className="bg-green-950 w-60 p-3">
          <h1 className="flex text-2xl items-center gap-3 font-medium justify-center"> <CircleCheck />INSPIRE</h1>
          <p>
            Self discovery, career sensitizaion, Employability and
            Enterpreneurship Development
          </p>
        </div>
        <div className="bg-orange-500 h-40 w-60 p-3">
          <h1 className="flex justify-center items-center gap-3 font-medium  text-2xl"><CircleCheck/>START</h1>
          <p>Basic Enterpreneurship, Ideation and Business Model Canvas</p>
        </div>
      </div>

      <div className="flex justify-self-center gap-5 m-5 text-white text-center">
        <div className="bg-red-950 w-60 p-3">
          <h1 className="flex justify-center items-center gap-3 font-medium  text-2xl"> <CircleCheck/>CREATE</h1>
          <p>
            Business Innovation, Productivity Enhancement and Groth Planning
          </p>
        </div>
        <div className="bg-blue-600 h-40 w-60 p-3">
          <h1 className="flex justify-center items-center gap-3 font-medium  text-2xl"><CircleCheck/>SCALE</h1>
          <p>
            Business Innovation, Productivity Enhancement and Growth Planning
          </p>
        </div>
      </div>
      <div className="flex h-15 bg-orange-700 w-130 justify-self-center m-4 items-center rounded-full justify-between">
        <div className="flex text-white gap-2 items-center">
          <h1 className="bg-white size-8 rounded-full p-1 ml-3"><MapPin className="text-orange-700"/></h1>
          <p>TAEN Business Complex 3rd Floor <br /> along old airpot, Jos Nigeria</p>
        </div>

        <div className="flex text-white gap-2">
          <h1 className="bg-white size-8 rounded-full p-1"><PhoneCallIcon className="text-orange-700 h-5"/></h1>
          <p className="mr-3
          ">+234 7035 639 491</p>
        </div>
      </div>
    </div>
  );
};

export default Boxes;
