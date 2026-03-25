import React, { useState } from 'react'
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter, FaWhatsapp } from 'react-icons/fa'

const getintouch = () => {

    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [message, setmessage] = useState("")


    const onsubmit = async (e) => {
        e.preventDefault()

        try {
            const res = await fetch("http://localhost:3000/api/reg/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message })
            })

            const data = await res.json()
            alert(data.message)

            setname(""),
                setemail(""),
                setmessage("")

        } catch (err) {
            console.log("error occurs", err)
        }
    }

    const openwhatsap = () => {
        const phonenumber = "8168345816"
        const autofill = "hyy what do you want to ask from admin 🗨️"

        const url = `https://wa.me/${phonenumber}?text=${encodeURIComponent(autofill)}`
        window.open(url, '_blank')
    }

    return (
        <div className='py-20 bg-dark-200'>

            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>Get In
                    <span className='text-purple'>Touch</span>
                </h2>
                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>have a project in a mind or want to collaborate ? lets talk !</p>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                    <div>
                        <form className='space-y-6' onSubmit={onsubmit}>
                            <div>
                                <label >your name</label>
                                <input
                                    className='w-full bg-dark-400 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                                    value={name}
                                    onChange={(e) => setname(e.target.value)}
                                    type="text"></input>
                            </div>

                            <div>
                                <label >email address</label>
                                <input
                                    className='w-full bg-dark-400 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                                    value={email}
                                    onChange={(e) => setemail(e.target.value)}
                                    type="email"></input>
                            </div>

                            <div>
                                <label >your message</label>
                                <textarea
                                    className='w-full h-40 bg-dark-400 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                                    value={message}
                                    onChange={(e) => setmessage(e.target.value)}
                                ></textarea>
                            </div>

                            <button type="submit"
                                className='w-full px-6 py-3 bg-purple rounded-lg font-mediumn hover:bg-purple-700 transition duration-300  cursor-pointer '
                            >submit details</button>
                        </form>
                    </div>

                    <div className='space-y-8'>
                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mr-4'>
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Location</h3>
                                <p className='text-gray-400'>Ambala cantt,219,H.B.C</p>
                            </div>
                        </div>

                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mr-4'>
                                <FaEnvelope />
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Email</h3>
                                <p className='text-gray-400'>yuvrajmadhok153@gmail.com</p>
                            </div>
                        </div>

                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mr-4'>
                                <FaPhone />
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>phone no</h3>
                                <p className='text-gray-400'>8168345816</p>
                            </div>
                        </div>

                        <div className='pt-4'>
                            <h3 className='text-lg font-semibold mb-4'>follow me</h3>
                            <div className='flex space-x-4'>

                                <div className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-white hover:text-black transition duration-300'
                                    onClick={() => window.open("https://github.com/yuvrajmadhok153-beep", "_blank")}
                                >
                                    <FaGithub />
                                </div>

                                <div className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition duration-300'
                                    onClick={() => window.open("https://www.linkedin.com/in/YuvrajMadhok/", "_blank")}
                                >
                                    <FaLinkedin />
                                </div>

                                <div className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-pink-500 hover:bg-pink-500 hover:text-white transition duration-300'
                                    onClick={() => window.open("https://www.instagram.com/yuvrajjjjjj_/", "_blank")}
                                >

                                    <FaInstagram />
                                </div>

                                <div className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition duration-300'
                                    onClick={openwhatsap}
                                >
                                    <FaWhatsapp />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    )
}

export default getintouch
