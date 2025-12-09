import { default as pic1 } from "../assets/1.jpg";
import { default as pic2 } from "../assets/2.jpg";
import { default as pic3 } from "../assets/3.jpg";
import {default as pic4} from '../assets/4.jpg';
import {default as pic5} from '../assets/5.jpg';
import {default as pic6} from  '../assets/6.jpg'

const Card = () => {
  return (
    <main className=" flex flex-wrap items-center justify-center gap-8  ">
      <div className="max-w-xs p-2 border rounded-lg shadow-md ">
        <img src={pic1} alt="pic" className="rounded-md h-[300px]" />
        <p className="text-lg">Sony Wh-Ch510 Bluetooth Wireless</p>
        <div className="flex justify-between items-center mt-3">
          <span>$149</span>
          <span className="py-1.5 px-3 font-bold  bg-green-500 rounded-md">
            Add To Cart
          </span>
        </div>
      </div>

      <div className="max-w-xs p-2 border rounded-lg shadow-md flex flex-col justify-center ">
        <img src={pic2} alt="pic" className="rounded-md  h-[300px]" />
        <p className="text-lg">Sony Wh-Ch510 Bluetooth Wireless</p>
        <div className="flex justify-between items-center mt-3">
          <span>$149</span>
          <span className="py-1.5 px-3 font-bold  bg-green-500 rounded-md">
            Add To Cart
          </span>
        </div>
      </div>

      <div className="max-w-xs p-2 border rounded-lg shadow-md flex flex-col justify-center">
        <img src={pic3} alt="pic" className="rounded-md  h-[300px]" />
        <p className="text-lg">Sony Wh-Ch510 Bluetooth Wireless</p>
        <div className="flex justify-between items-center mt-3">
          <span>$149</span>
          <span className="py-1.5 px-3 font-bold  bg-green-500 rounded-md">
            Add To Cart
          </span>
        </div>
      </div>
        <div className="max-w-xs p-2 border rounded-lg shadow-md flex flex-col justify-center">
        <img src={pic4} alt="pic" className="rounded-md  h-[300px]" />
        <p className="text-lg">Sony Wh-Ch510 Bluetooth Wireless</p>
        <div className="flex justify-between items-center mt-3">
          <span>$149</span>
          <span className="py-1.5 px-3 font-bold  bg-green-500 rounded-md">
            Add To Cart
          </span>
        </div>
      </div>

        <div className="max-w-xs p-2 border rounded-lg shadow-md flex flex-col justify-center">
        <img src={pic5} alt="pic" className="rounded-md  h-[300px]" />
        <p className="text-lg">Sony Wh-Ch510 Bluetooth Wireless</p>
        <div className="flex justify-between items-center mt-3">
          <span>$149</span>
          <span className="py-1.5 px-3 font-bold  bg-green-500 rounded-md">
            Add To Cart
          </span>
        </div>
      </div>

        <div className="max-w-xs p-2 border rounded-lg shadow-md flex flex-col justify-center">
        <img src={pic6} alt="pic" className="rounded-md  h-[300px]" />
        <p className="text-lg">Sony Wh-Ch510 Bluetooth Wireless</p>
        <div className="flex justify-between items-center mt-3">
          <span>$149</span>
          <span className="py-1.5 px-3 font-bold  bg-green-500 rounded-md">
            Add To Cart
          </span>
        </div>
      </div>

    </main>
  );
};

export default Card;
