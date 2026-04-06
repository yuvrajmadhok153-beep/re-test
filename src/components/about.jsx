import React from 'react'
import { motion } from 'framer-motion'
import Pics from '../assets/profile.jpg'
// import Cards from './about.cards.jsx'

const about = () => {
    return (
        <div
            className='py-20 bg-dark-200'
        >
            <div className='container mx-auto px-4'>
                <h2 className='text-3xl font-bold text-center mb-4'>
                    about <span className='text-purple'>me</span>
                </h2>

                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                    get to know more about my background and passion
                </p>

                <div className='flex flex-col md:flex-row items-center gap-12'>
                    <div className='md:w-1/2 rounded-2xl overflow-hidden'>
                        <motion.img
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                            viewport={{ once: false, amount: 0.2 }}
                            className='w-full h-full object-cover'
                            src="https://portfolio-shanu-chhetri.vercel.app/img/profile.jpg" alt="My profile picture" />
                        {/* content box */}
                    </div>

                    <div className='md:w-1/2'>
                        <div className='rounded-2xl p-8'>
                            <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
                            <p className='text-gray-300 mb-6'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat quos assumenda illo earum, officia cumque similique minus minima architecto deserunt dignissimos possimus magni dicta incidunt quisquam dolorem, aliquid harum nesciunt?</p>

                            <p className='text-gray-300 mb-12'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit molestiae cupiditate exercitationem nisi, facilis sed, repellendus reiciendis ad ratione perferendis placeat temporibus voluptas odio dolore perspiciatis, possimus omnis quos nihil!</p>
                        </div>

                        {/* <Cards /> */}

                    </div>



                </div>
            </div>
        </div>
    )
}

export default about



