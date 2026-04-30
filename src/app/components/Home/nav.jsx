/*import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import { Homeh } from "../../Pages/Home";
import { Abouta } from "../../Pages/About";
import { Servicess } from "../../Pages/Services";
import { Portfoliop } from "../../Pages/Portfolio";
import { Contactc } from "../../Pages/Contact";
export const Nav=()=>{

    return(
     <BrowserRouter>
            <nav className="max-w-300 w-full p-4  bg-white/20 backdrop-blur-md fixed top-10 left-1/2 -translate-x-1/2 border
              border-white/20 rounded-xl z-50">


                <div>
                 <div className="flex justify-between items-start">

                   <div className="space-y-2 my-auto">
                    <a className="font-bold text-white text-2xl" href="">VERTEX</a>
                   </div>
                   
                    <div className="space-y-2 my-auto text-[17px]">
                        <ul className="flex gap-6 text-white/40 ">
                          <Link to="/home">Home</Link>
                          <Link to="/about">About</Link>
                          <Link to="/services">Services</Link>
                          <Link to="/portfolio">Portfolio</Link>
                          <Link to="/contact">Contact</Link>
                        </ul>
                    </div>

                      <div className="space-y-2">
                        <button className="px-7 py-3 bg-white/10 border-white/20 backdrop-blur-md rounded-lg text-white font-bold">
                            Get Started
                        </button>
                      </div>

                 </div>
                </div>
            </nav>
            <Routes>
              <Route path="/home" element={<Homeh/>}></Route>
              <Route path="/about" element={<Abouta/>}></Route>
              <Route path="/services" element={<Servicess/>}></Route>
              <Route path="/portfolio" element={<Portfoliop/>}></Route>
              <Route path="/contact" element={<Contactc/>}></Route>
            </Routes>
            </BrowserRouter>
    );
}*/
import Link from "next/link";


export const Nav = () => {
  return (
      <nav className="max-w-300 w-full p-4 bg-white/20 backdrop-blur-md fixed top-10 left-1/2 -translate-x-1/2 border border-white/20 rounded-xl z-50">
        <div className="flex justify-between items-start">
          <div className="space-y-2 my-auto">
            <span className="font-bold text-white text-2xl">VERTEX</span>
          </div>

          <div className="space-y-2 my-auto text-[17px]">
            <ul className="flex gap-6 text-white/40">
                <li><Link href="/home">Home</Link></li>
               <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
          <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <button className="px-7 py-3 bg-white/10 border-white/20 backdrop-blur-md rounded-lg text-white font-bold">
              Get Started
            </button>
          </div>
        </div>
      </nav>
  );
};
