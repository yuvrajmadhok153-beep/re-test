import React from 'react'
import { Lightbulb, Paintbrush, Code2 } from 'lucide-react'

const Cards = () => {
  const features = [
    {
      id: 1,
      title: "Innovative",
      description: "I love creating unique solutions to complex problems with cutting-edge technologies.",
      icon: <Lightbulb size={32} className="text-cyan-400" />,
    },
    {
      id: 2,
      title: "Design Oriented",
      description: "Beautiful design and user experience are at the heart of everything I create.",
      icon: <Paintbrush size={32} className="text-cyan-400" />,
    },
    // {
    //   id: 3,
    //   title: "Clean Code",
    //   description: "I write maintainable, efficient code following best practices and modern patterns.",
    //   icon: <Code2 size={32} className="text-cyan-400" />,
    // }
  ]

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
      {features.map((data) => {
        return (
          <div
            key={data.id}
            className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'
          >
            <div className='text-purple text-4xl mb-4'>
              {data.icon}
            </div>
            <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
            <p className='text-gray-400'>{data.description}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Cards