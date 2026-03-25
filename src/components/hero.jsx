// import React from 'react'
// import { motion } from 'framer-motion'
// import Pics from '../assets/mypic.jpeg'

// const hero = () => {
//     return (
//         <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             viewport={{ once: true }}
//             id="home"
//             className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
//         >
//             <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between '>
//                 <div className='md:w1/2 mb-10 md:mb-0'>
//                     {/* text left */}
//                     <h1 className="text-4xl md:6xl font-bold mb-4 ">
//                         Hi, I'm <span className='text-purple'>yuvraj</span>
//                     </h1>
//                     <h2 className='text-2xl md:text-4xl font-semibold  mb-6 typewriter '>frontend developer</h2>
//                     <p className='text-lg text-gray-300 mb-8'>i create stunning web experiences with modern technologies and innovative design.</p>

//                     <div className='flex space-x-4'>
//                         <a href="#projects" className='px-6  py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300'>view work</a>
//                         <a href="#contact" className='px-6  py-3 border  border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'> contact me</a>

//                     </div>
//                 </div>
//                 {/* image right */}
//                 <div className='md:w-1/2 flex justify-center'>
//                     <div className='realtive w-64 h-64 md:h-80 md:w-80'>
//                         <div className='bsolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink animate-pulse-slow opacity-70'>
//                             <motion.img
//                             animate={{y:[0,-20,0]}}
//                             transition={{
//                                 duration:4,
//                                 repeat:Infinity,
//                                 repeatType:"loop",
//                                 ease:"easeInOut"
//                             }}
//                             className='relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 animate-float'
//                              src={Pics} alt="" />
//                         </div>

//                     </div>

//                 </div>

//             </div>

//         </motion.div>
//     )
// }

// export default hero


// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import Pics from '../assets/profile.jpg';

// // const Hero = () => {
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 50 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       transition={{ duration: 0.6, ease: "easeOut" }}
// //       viewport={{ once: true }}
// //       id="home"
// //       className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
// //     >
// //       <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
// //         {/* Text Left */}
// //         <div className='md:w-1/2 mb-10 md:mb-0'>
// //           <h1 className="text-4xl md:text-6xl font-bold mb-4">
// //             Hi, I'm <span className='text-purple'>yuvraj</span>
// //           </h1>
// //           <h2 className='text-2xl md:text-4xl font-semibold mb-6 typewriter'>full stack developer</h2>
// //           <p className='text-lg text-gray-300 mb-8'>
// //             I create stunning web experiences with modern technologies and innovative design.
// //           </p>

// //           <div className='flex space-x-4'>
// //             <a href="#projects" className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300'>view work</a>
// //             <a href="#contact" className='px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'>contact me</a>
// //           </div>
// //         </div>

// //         {/* Image Right */}
// //         <div className='md:w-1/2 flex justify-center'>
// //           <div className='relative w-64 h-64 md:h-80 md:w-80'>
// //             <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink animate-pulse-slow opacity-70'></div>
// //             <motion.img src={Pics} alt="Profile" className='relative w-full h-full object-cover rounded-full' />
// //           </div>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default Hero; 


import React from 'react';
import { motion } from 'framer-motion';
import Pics from '../assets/mypic.jpeg';

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
    >
      <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>

        {/* Left Text Section (Your Original) */}
        <div className='md:w-1/2 mb-10 md:mb-0'>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className='text-purple'>yuvraj</span>
          </h1>
          <h2 className='text-2xl md:text-4xl font-semibold mb-6 typewriter'>
            frontend developer
          </h2>
          <p className='text-lg text-gray-300 mb-8'>
            i create stunning web experiences with modern technologies and innovative design.
          </p>

          <div className='flex space-x-4'>
            <a href="#projects" className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
              view work
            </a>
            <a href="#contact" className='px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
              contact me
            </a>
          </div>
        </div>

        {/* Right Image Section (Glowing + Floating Animation) */}
        <div className='md:w-1/2 flex justify-center'>
          <div className='relative w-64 h-64 md:w-80 md:h-80'>

            {/* Glowing Circle */}
            <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500
                            opacity-70 blur-2xl animate-pulse'></div>

            {/* Floating Profile Image */}
            <motion.img
              src={Pics}
              alt="Yuvraj Madhok - Frontend Developer"
              className='relative w-full h-full rounded-full object-cover z-10'
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut"
              }}
            />

          </div>
        </div>

      </div>
    </motion.section>
  );
};

export default Hero;