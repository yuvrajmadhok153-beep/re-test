

import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

const projectData = [
    {
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        title: "Portfolio Website",
        description:
            "A modern and responsive personal portfolio website built to showcase my skills, projects, and contact information with a clean user interface.",
        tech: ["React", "Tailwind CSS", "Framer Motion"],
    },
    {
        image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
        title: "E-commerce Website",
        description:
            "A fully responsive e-commerce frontend with product cards, shopping cart UI, category sections, and smooth user experience.",
        tech: ["React", "Tailwind CSS", "JavaScript"],
    },
    {
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
        title: "Admin Dashboard",
        description:
            "A dashboard interface with cards, statistics, tables, and clean layouts for managing data in a professional way.",
        tech: ["React", "Tailwind CSS", "Chart.js"],
    },
    {
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
        title: "Task Manager App",
        description:
            "A task management application where users can add, update, and delete tasks with a simple and user-friendly design.",
        tech: ["React", "CSS", "Local Storage"],
    },
    {
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
        title: "Blog Website",
        description:
            "A blog platform design with featured posts, categories, and responsive layouts to provide a better reading experience.",
        tech: ["React", "Tailwind CSS", "Firebase"],
    },
    {
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        title: "Weather App",
        description:
            "A weather application that displays real-time weather information with a clean layout and responsive interface.",
        tech: ["React", "API", "Tailwind CSS"],
    },
]

const Projects = () => {
    return (
        <div className="py-20 bg-dark-200" id="projects">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-4">
                    My <span className="text-purple">Projects</span>
                </h2>

                <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    A selection of my recent work showcasing responsive design, clean code,
                    and modern web development practices.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {projectData.map((data, index) => (
                        <div
                            key={index}
                            className="bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer shadow-lg"
                        >
                            <img
                                src={data.image}
                                alt={data.title}
                                className="w-full h-60 object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2 text-white">
                                    {data.title}
                                </h3>

                                <p className="text-gray-400 mb-4">{data.description}</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {data.tech.map((item, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-3 py-1 bg-dark-400 rounded-full text-sm text-white"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                <div className='flex gap-2'>
                                    <a href="#" className='flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 '>view demo</a>
                                    <a href="#" className='flex-1 text-center px-4 py-2 border border-purple font-medium rounded-lg hover:bg-purple/20 transition duration-300 '>code</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='text-center'>

                    <div className='text-centre mt-12'>
                        <a href="#" className='inline-flex items-centre px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300 '>
                            <span> View More Projects</span>
                            <FaArrowRight className='ml-2' />
                        </a>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Projects
