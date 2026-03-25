
// import React from "react";
// import { FaLaptopCode, FaPalette, FaProjectDiagram, FaJsSquare, FaRocket } from 'react-icons/fa';


// const Certificates = () => {
// return (
//   <div className="py-20 bg-dark-100" id="learning">
//     <div className="container mx-auto px-6 max-w-4xl">

//       <h2 className="text-3xl font-bold text-center mb-6">
//         My <span className="text-purple capitalize">Learning & Achievements</span>
//       </h2>

//       <p className="text-gray-400 text-center mb-12">
//         My journey as a frontend developer has been focused on continuous learning, hands-on practice, and building real-world projects.
//       </p>

//       <div className="space-y-6">

//         <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
//           <FaLaptopCode className="text-purple w-6 h-6 mt-1 mr-4" />
//           <p>
//             Participated in multiple <span className="text-white font-medium">hackathons</span>, collaborating with teams to build creative and functional web solutions under time constraints.
//           </p>
//         </div>

//         <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
//           <FaPalette className="text-purple w-6 h-6 mt-1 mr-4" />
//           <p>
//             Worked on <span className="text-white font-medium">UI/UX and design practices</span>, improving my ability to create clean, responsive, and user-friendly interfaces.
//           </p>
//         </div>

//         <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
//           <FaProjectDiagram className="text-purple w-6 h-6 mt-1 mr-4" />
//           <p>
//             Built several <span className="text-white font-medium">frontend projects</span> using modern technologies like React and Tailwind CSS, focusing on performance and scalability.
//           </p>
//         </div>

//         <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
//           <FaJsSquare className="text-yellow-400 w-6 h-6 mt-1 mr-4" />
//           <p>
//             Strengthened my understanding of <span className="text-white font-medium">JavaScript fundamentals</span>, including DOM manipulation, asynchronous programming, and ES6+ concepts.
//           </p>
//         </div>

//         <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
//           <FaRocket className="text-purple w-6 h-6 mt-1 mr-4" />
//           <p>
//             Continuously exploring new tools, frameworks, and best practices to improve my development workflow.
//           </p>
//         </div>

//       </div>
//     </div>
//   </div>
// );


 
// };

// export default Certificates;

import { FaLaptopCode, FaPalette, FaProjectDiagram, FaJsSquare, FaRocket } from 'react-icons/fa';

const LearningSection = () => {
  return (
    <div className="py-20 bg-dark-100" id="learning">
      <div className="container mx-auto px-6 max-w-4xl">

        <h2 className="text-3xl font-bold text-center mb-6">
          My <span className="text-purple capitalize">Learning & Achievements</span>
        </h2>

        <p className="text-gray-400 text-center mb-12">
          My journey as a frontend developer has been focused on continuous learning, hands-on practice, and building real-world projects.
        </p>

        <div className="space-y-6">

          <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <FaLaptopCode className="w-6 h-6 mt-1 mr-4 text-blue-400" />
            <p>
              Participated in multiple <span className="text-white font-medium">hackathons</span>, collaborating with teams to build creative and functional web solutions under time constraints.
            </p>
          </div>

          <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <FaPalette className="w-6 h-6 mt-1 mr-4 text-pink-400" />
            <p>
              Worked on <span className="text-white font-medium">UI/UX and design practices</span>, improving my ability to create clean, responsive, and user-friendly interfaces.
            </p>
          </div>

          <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <FaProjectDiagram className="w-6 h-6 mt-1 mr-4 text-green-400" />
            <p>
              Built several <span className="text-white font-medium">frontend projects</span> using modern technologies like React and Tailwind CSS, focusing on performance and scalability.
            </p>
          </div>

          <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <FaJsSquare className="w-6 h-6 mt-1 mr-4 text-yellow-400" />
            <p>
              Strengthened my understanding of <span className="text-white font-medium">JavaScript fundamentals</span>, including DOM manipulation, asynchronous programming, and ES6+ concepts.
            </p>
          </div>

          <div className="flex items-start bg-dark-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <FaRocket className="w-6 h-6 mt-1 mr-4 text-purple-400" />
            <p>
              Continuously exploring new tools, frameworks, and best practices to improve my development workflow.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LearningSection;