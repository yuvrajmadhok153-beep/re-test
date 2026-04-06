// import React, { useState } from 'react'
// import { FaBars } from 'react-icons/fa'
// import { FaXmark } from 'react-icons/fa6';
// import Link from 'react-router-dom'

// const navbar = () => {

//     const [showmenu, setshowmenu] = useState(false)

//     return (
//         <nav className='fixed w-full z-50 bg-dark-100/90   backdrop-blur-sm py-4 px-8 shadow-lg '>
//             <div className='container mx-auto flex justify-between items-center '>

//                 <div>
//                     <a href="#" className='text-3xl font-bold text-white'>
//                         my 
//                         <span className='text-purple'> portfolio</span>
//                         <div className='w-4 h-4 bg-purple rounded-full'></div>
//                     </a>
//                 </div>

//                 <div className='hidden md:flex space-x-10'>
//                     <a href="#home" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>home</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a href="#about" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>about</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a href="#skills" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>skills</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a href="#projects" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>projects</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a href="#experience" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>learnings</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a href="#contact" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>contact</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>
//                 </div>

//                 {/* {mobile btn} */}

//                 <div className='md:hidden'>
//                     {showmenu ? (
//                         <FaXmark
//                             onClick={() => setshowmenu(false)}  // <-- close menu
//                             className='text-2xl cursor-pointer'
//                         />
//                     ) : (
//                         <FaBars
//                             onClick={() => setshowmenu(true)}  // <-- open menu
//                             className='text-2xl cursor-pointer'
//                         />
//                     )}
//                 </div>

//             </div>

//             {/* {mobie menu bar} */}

//             {showmenu && (
//                 <div className='md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center'>
//                     <a
//                         onClick={() => setshowmenu(false)}  // <-- close menu when link clicked
//                         href="#home"
//                         className='relative text-white/80 transition duration-300 hover:text-purple group'
//                     >
//                         <span>home</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a onClick={() => setshowmenu(false)} href="#about" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>about</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a onClick={() => setshowmenu(false)} href="#skills" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>skills</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a onClick={() => setshowmenu(false)} href="#experience" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>exoerience</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                     <a onClick={() => setshowmenu(false)} href="#contact" className='relative text-white/80 transition duration-300 hover:text-purple group'>
//                         <span>contact</span>
//                         <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
//                     </a>

//                 </div>
//             )}

//         </nav>
//     )
// }

// export default navbar
import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import { Link } from "react-router-dom";

const Navbar = () => {

    const [showmenu, setshowmenu] = useState(false);

    return (
        <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>
            <div className='container mx-auto flex justify-between items-center'>

                <div>
                    <Link to="/" className='text-3xl font-bold text-white'>
                        my <span className='text-purple'>portfolio</span>
                        <div className='w-4 h-4 bg-purple rounded-full'></div>
                    </Link>
                </div>

                {/* desktop menu */}
                <div className='hidden md:flex space-x-10'>

                    <Link to="/" className='relative text-white/80 hover:text-purple group'>
                        home

                    </Link>

                    <Link to="/about" className='relative text-white/80 hover:text-purple group'>
                        about

                    </Link>

                    <Link to="/footer" className='relative text-white/80 hover:text-purple group'>
                        skills

                    </Link>

                    <Link to="/about" className='relative text-white/80 hover:text-purple group'>
                        projects

                    </Link>

                    <Link to="/" className='relative text-white/80 hover:text-purple group'>
                        learnings

                    </Link>

                    <Link to="/about" className='relative text-white/80 hover:text-purple group'>
                        contact

                    </Link>

                </div>

                {/* mobile button */}
                <div className='md:hidden'>
                    {showmenu ? (
                        <FaXmark onClick={() => setshowmenu(false)} className='text-2xl cursor-pointer' />
                    ) : (
                        <FaBars onClick={() => setshowmenu(true)} className='text-2xl cursor-pointer' />
                    )}
                </div>

            </div>

            {/* mobile menu */}
            {showmenu && (
                <div className='md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-6 text-center justify-center'>

                    <Link onClick={() => setshowmenu(false)} to="/" className='text-white/80 hover:text-purple'>
                        home
                    </Link>

                    <Link onClick={() => setshowmenu(false)} to="/" className='text-white/80 hover:text-purple'>
                        about
                    </Link>

                    <Link onClick={() => setshowmenu(false)} to="/" className='text-white/80 hover:text-purple'>
                        skills
                    </Link>

                    <Link onClick={() => setshowmenu(false)} to="/" className='text-white/80 hover:text-purple'>
                        experience
                    </Link>

                    <Link onClick={() => setshowmenu(false)} to="/" className='text-white/80 hover:text-purple'>
                        contact
                    </Link>

                </div>
            )}

        </nav>
    );
};

export default Navbar;