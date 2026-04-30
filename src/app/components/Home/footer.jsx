
export const Footer=()=>{

    return(
        <footer className="relative py-16 border-t border-white/5">
            <div className="grid grid-cols-4 max-w-400 mx-auto items-start px-15">
                
               <div className="space-y-2 ml-40">
               <h5 className="text-3xl text-white">VERTEX</h5>
               <p 
               className="text-white/40"
               >Premium web solutions that drive  business growth and <br /> digital excellence.</p>

               </div>
               <div className="space-y-2 grid ml-25">
               <h6 className="text-2xl text-white font-bold">Services</h6>
                 <a href="">UI/UX Design</a>
                 <a href="">Development</a>
                 <a href="">E-commerce</a>
                 <a href="">Support</a>
               </div>

               <div className="space-y-2 grid ml-20">
                <h6 className="text-2xl text-white font-bold">Company</h6>
                <a className="" href="">About</a>
                <a href="">Portfolio</a>
                <a href="">Contact</a>
               </div>

               <div className="space-y-2">
                   <h6 className="text-2xl text-white font-bold">Contact</h6>
                   <p>muhliev947@gmail.com</p>
                   <p>VERTEX@</p>
               </div>
            </div>
                <hr className="mx-auto w-300 m-6"/>
             <div className="flex mt-5 justify-between mx-12">
                <div>
                <p className="text-white/40">©2026 Vertex. All rights reserved.</p>
                </div>

                <div className="flex gap-2">
                <a href="">Privacy</a>
                <a href="">Terms</a>
                </div>
             </div>
        </footer>
    )
}