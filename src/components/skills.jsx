

import React from 'react'
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJsSquare, FaDatabase } from 'react-icons/fa'

const Skills = () => {

  const skillsData = [
    {
      title: "Frontend Development",
      description: "I build responsive and interactive user interfaces using modern frontend technologies. I focus on performance, accessibility, and pixel-perfect designs to ensure the best user experience.",
      icon: <FaReact size={28} className="text-purple" />,
      tags: ["React", "Tailwind", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Backend Development",
      description: "I create robust backend APIs and database systems, ensuring security, scalability, and efficiency. I have experience integrating multiple services and optimizing server-side performance.",
      icon: <FaNodeJs size={28} className="text-green-500" />,
      tags: ["Node.js", "Express", "MongoDB", "SQL"]
    },
    {
      title: "Web Design",
      description: "I design clean and modern UI/UX for web applications. My designs are intuitive, user-friendly, and optimized for both desktop and mobile devices, keeping accessibility in mind.",
      icon: <FaHtml5 size={28} className="text-orange-500" />,
      tags: ["Figma", "Photoshop", "HTML5", "CSS3"]
    },
    {
      title: "JavaScript Mastery",
      description: "I write clean, efficient, and modern JavaScript code, leveraging ES6+ features, asynchronous programming, and modular design patterns to create scalable applications.",
      icon: <FaJsSquare size={28} className="text-yellow-500" />,
      tags: ["ES6+", "DOM", "Fetch API", "Promises"]
    },
    {
      title: "CSS Animations",
      description: "I create smooth animations and transitions using CSS3 and Tailwind. My focus is to enhance user experience without compromising performance or accessibility.",
      icon: <FaCss3Alt size={28} className="text-blue-500" />,
      tags: ["CSS3", "Transitions", "Animations", "Tailwind"]
    },
    {
      title: "Database Management",
      description: "I design and manage databases efficiently, ensuring data integrity, security, and performance. Experienced with both SQL and NoSQL databases for scalable applications.",
      icon: <FaDatabase size={28} className="text-red-500" />,
      tags: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"]
    }
  ]

  return (
    <div className='py-20 bg-dark-100'>
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>
          My <span className='text-purple'>Skills</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
          Technologies I work with to bring ideas to life
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
          {skillsData.map((data, index) => (
            <div key={index} className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 cursor-pointer'>
              <div className='flex items-center mb-4 gap-4'>
                <div>{data.icon}</div>
                <h3 className='text-xl font-semibold'>{data.title}</h3>
              </div>
              <p className='text-gray-400 mb-4'>{data.description}</p>
              <div className='flex flex-wrap gap-2'>
                {data.tags.map((tech) => (
                  <span key={tech} className='px-3 py-1 bg-dark-400 rounded-full text-sm'>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills