import { default as useTitle } from "../hooks/useTitle";
import { default as pic1 } from "../assets/1.jpg";
import { default as pic2 } from "../assets/2.jpg";

const Cart = ({ title }) => {
  useTitle(title);
  return (
    <main>
      <section className="max-w-7xl py-8">
        <h1 className="text-center text-4xl font-bold mb-6">Cart items: 2</h1>
        <div className="flex flex-col gap-3">
          <div className=" flex flex-col md:flex-row justify-between items-center p-3 border rounded-lg">
            <img src={pic2} alt="pic" className="w-[300px] h-[200px] rounded-lg" />
            <span className="text-xl">Sony wh-Ch510 Bluetooth Wireless</span>
            <span className="text-xl max-md:mb-4">$149</span>
            <span className="p-3 bg-red-500 text-white font-bold rounded-md">Remove</span>
          </div>

          <div className="  flex flex-col md:flex-row  justify-between items-center p-3 border rounded-lg">
            <img src={pic1} alt="pic" className="w-[300px] h-[200px] rounded-lg" />
            <span className="text-xl">Sony wh-Ch510 Bluetooth Wireless</span>
            <span className="text-xl max-md:mb-4">$149</span>
            <span className="p-3 bg-red-500 text-white font-bold rounded-md">Remove</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Cart;
